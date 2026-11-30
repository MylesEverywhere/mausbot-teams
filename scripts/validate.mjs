#!/usr/bin/env node
/**
 * Validate every teams/<slug>/team.md and bots/<slug>/bot.md in mausbot-teams
 * against BotMRR v2 structural rules, SKILL.md frontmatter rules, and public-repo sanitization.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const ALLOWED_COLORS = new Set([
  "green", "blue", "red", "orange", "purple", "cyan",
  "pink", "yellow", "teal", "coral", "silver", "chrome",
]);

const FORBIDDEN_PATTERNS = [
  { name: "absolute_mac_user_path", re: /\/Users\/[A-Za-z0-9._-]+/g },
  { name: "absolute_volumes_path", re: /\/Volumes\/[A-Za-z0-9 ._-]+/g },
  { name: "local_username", re: /\bsvgmsoundstudio\b/gi },
  { name: "private_pc_hostname", re: /\bSTC-10196\b/gi },
  { name: "tailscale_domain", re: /tail373df1\.ts\.net/gi },
  { name: "tailscale_ip", re: /\b100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+\b/g },
  { name: "personal_email", re: /[A-Za-z0-9._%+-]+@(?:gmail\.com|everywhere\.golf)/gi },
  { name: "em_dash", re: /\u2014/g },
  { name: "secret_token", re: /\b(?:sk-[A-Za-z0-9]{16,}|AIza[0-9A-Za-z_-]{20,}|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|xai-[A-Za-z0-9]{16,})\b/g },
];

const errors = [];

function walkFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walkFiles(p));
    else out.push(p);
  }
  return out;
}

function checkSanitization(filePath) {
  const rel = filePath.slice(ROOT.length + 1);
  if (rel === "scripts/validate.mjs") return;
  const text = readFileSync(filePath, "utf8");
  for (const { name, re } of FORBIDDEN_PATTERNS) {
    re.lastIndex = 0;
    const m = text.match(re);
    if (m) errors.push(`${rel}: forbidden public-repo pattern '${name}' matched: ${m[0]}`);
  }
}

function parseTopLevelList(fm, keyName) {
  const lines = fm.split(/\r?\n/);
  const items = [];
  let inBlock = false;
  for (const line of lines) {
    if (new RegExp(`^${keyName}:\\s*$`).test(line)) {
      inBlock = true;
      continue;
    }
    if (inBlock) {
      if (/^[A-Za-z0-9_-]+:/.test(line)) break;
      const m = line.match(/^\s+-\s+([A-Za-z0-9._/-]+)\s*$/);
      if (m) items.push(m[1]);
    }
  }
  return items;
}

function parseSkillFilesMap(fm) {
  const lines = fm.split(/\r?\n/);
  const map = new Map();
  let inBlock = false;
  let currentSkill = null;
  for (const line of lines) {
    if (/^skillFiles:\s*$/.test(line)) {
      inBlock = true;
      continue;
    }
    if (!inBlock) continue;
    if (/^[A-Za-z0-9_-]+:/.test(line)) break;
    const skillMatch = line.match(/^  ([a-z0-9-]+):\s*$/);
    if (skillMatch) {
      currentSkill = skillMatch[1];
      if (!map.has(currentSkill)) map.set(currentSkill, []);
      continue;
    }
    const fileMatch = line.match(/^    -\s+(.+?)\s*$/);
    if (fileMatch && currentSkill) {
      map.get(currentSkill).push(fileMatch[1].replace(/^["']|["']$/g, ""));
    }
  }
  return map;
}

function countAgentsInBlock(fm) {
  const lines = fm.split(/\r?\n/);
  let inAgents = false;
  let count = 0;
  for (const line of lines) {
    if (/^agents:\s*$/.test(line)) {
      inAgents = true;
      continue;
    }
    if (!inAgents) continue;
    if (/^[A-Za-z0-9_-]+:/.test(line)) break;
    if (/^  -\s+key:\s*\S+/.test(line)) count += 1;
  }
  return count;
}

function validateSkillMd(folderDir, skillName, expectedSiblingFiles = []) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skillName)) {
    errors.push(`${folderDir}: invalid skill folder name '${skillName}'`);
    return;
  }
  const skillDir = join(folderDir, "skills", skillName);
  const skillPath = join(skillDir, "SKILL.md");
  if (!existsSync(skillPath)) {
    errors.push(`${folderDir}: missing skills/${skillName}/SKILL.md`);
    return;
  }
  const raw = readFileSync(skillPath, "utf8");
  const lineCount = raw.split(/\r?\n/).length;
  if (lineCount > 99) {
    errors.push(`skills/${skillName}/SKILL.md: exceeds 99-line shop-law limit (${lineCount} lines)`);
  }
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) {
    errors.push(`skills/${skillName}/SKILL.md: missing YAML frontmatter`);
    return;
  }
  const nameLine = m[1].match(/^name:\s*(.+)$/m);
  const descLine = m[1].match(/^description:\s*(.+)$/m);
  if (!nameLine || nameLine[1].trim().replace(/^["']|["']$/g, "") !== skillName) {
    errors.push(`skills/${skillName}/SKILL.md: frontmatter name must equal '${skillName}'`);
  }
  if (!descLine || !descLine[1].trim()) {
    errors.push(`skills/${skillName}/SKILL.md: frontmatter description is required`);
  }

  const actualSiblings = walkFiles(skillDir)
    .map((p) => p.slice(skillDir.length + 1).replace(/\\/g, "/"))
    .filter((rel) => rel !== "SKILL.md");
  const expectedSet = new Set(expectedSiblingFiles);
  for (const rel of actualSiblings) {
    if (!expectedSet.has(rel)) {
      errors.push(`${folderDir}: skills/${skillName}/${rel} is not declared in manifest skillFiles.${skillName}`);
    }
  }
  for (const rel of expectedSet) {
    if (!existsSync(join(skillDir, rel))) {
      errors.push(`${folderDir}: skillFiles.${skillName} declares '${rel}' but file is missing`);
    }
  }
}

function validateManifest(folderDir, kind) {
  const manifestName = kind === "team" ? "team.md" : "bot.md";
  const manifestPath = join(folderDir, manifestName);
  if (!existsSync(manifestPath)) {
    errors.push(`${folderDir}: missing ${manifestName}`);
    return;
  }
  const raw = readFileSync(manifestPath, "utf8");
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!fmMatch) {
    errors.push(`${manifestPath}: missing YAML frontmatter`);
    return;
  }
  const fm = fmMatch[1];
  const body = fmMatch[2];

  if (!/^botmrr:\s*2\s*$/m.test(fm)) {
    errors.push(`${manifestPath}: expected 'botmrr: 2'`);
  }
  for (const field of ["id:", "release:", "name:", "tagline:", "summary:", "category:", "license:", "setupMinutes:"]) {
    if (!fm.includes(field)) errors.push(`${manifestPath}: missing required field '${field}'`);
  }
  if (kind === "bot") {
    const agentCount = countAgentsInBlock(fm);
    if (agentCount !== 1) {
      errors.push(`${manifestPath}: bot.md must define exactly 1 agent, found ${agentCount}`);
    }
  }
  const colorMatches = [...fm.matchAll(/^\s*color:\s*([a-z]+)\s*$/gm)];
  if (!colorMatches.length) errors.push(`${manifestPath}: no agent appearance.color entries found`);
  for (const cm of colorMatches) {
    if (!ALLOWED_COLORS.has(cm[1])) {
      errors.push(`${manifestPath}: unsupported color '${cm[1]}'`);
    }
  }
  const enabledMatches = [...fm.matchAll(/^\s*enabledAfterInstall:\s*(\S+)\s*$/gm)];
  for (const em of enabledMatches) {
    if (em[1] !== "false") {
      errors.push(`${manifestPath}: routine enabledAfterInstall must be false, got '${em[1]}'`);
    }
  }
  const topSkills = parseTopLevelList(fm, "skills");
  const skillFilesMap = parseSkillFilesMap(fm);
  const skillsDir = join(folderDir, "skills");
  const diskSkills = new Set();
  if (existsSync(skillsDir)) {
    for (const sName of readdirSync(skillsDir)) {
      if (statSync(join(skillsDir, sName)).isDirectory()) {
        diskSkills.add(sName);
        validateSkillMd(folderDir, sName, skillFilesMap.get(sName) || []);
        if (!topSkills.includes(sName)) {
          errors.push(`${manifestPath}: skill '${sName}' exists in skills/ but is not referenced in frontmatter skills:`);
        }
      }
    }
  }
  for (const sName of topSkills) {
    if (!diskSkills.has(sName)) {
      errors.push(`${manifestPath}: frontmatter references skill '${sName}' but skills/${sName}/SKILL.md is missing`);
    }
  }
  for (const [sName, files] of skillFilesMap.entries()) {
    if (!diskSkills.has(sName)) {
      errors.push(`${manifestPath}: skillFiles references unknown skill '${sName}' (${files.join(", ")})`);
    }
  }
  for (let i = 0; i <= 10; i++) {
    if (!body.includes(`## ${i}.`)) {
      errors.push(`${manifestPath}: missing /mausbot section '## ${i}.'`);
    }
  }
}

for (const filePath of walkFiles(ROOT)) {
  checkSanitization(filePath);
}

for (const [base, kind] of [["teams", "team"], ["bots", "bot"]]) {
  const dir = join(ROOT, base);
  if (!existsSync(dir)) continue;
  for (const entry of readdirSync(dir)) {
    const sub = join(dir, entry);
    if (statSync(sub).isDirectory()) validateManifest(sub, kind);
  }
}

if (errors.length) {
  console.error("VALIDATION FAILED:\n" + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}

console.log("VALIDATION OK: All mausbot-teams manifests, skills, and public sanitization checks passed.");
