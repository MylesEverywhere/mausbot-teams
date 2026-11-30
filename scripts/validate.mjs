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
  { name: "nas_hostname", re: /\bugreen-nas\b/gi },
  { name: "private_currency_cents", re: /\$[0-9]{1,3}(?:,[0-9]{3})+\.[0-9]{2}\b/g },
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

function parseScalar(fm, keyName) {
  const m = fm.match(new RegExp(`^${keyName}:\\s*(.+?)\\s*$`, "m"));
  return m ? m[1].replace(/^["']|["']$/g, "") : null;
}

function parseTeamLeader(fm) {
  const lines = fm.split(/\r?\n/);
  let inTeam = false;
  for (const line of lines) {
    if (/^team:\s*$/.test(line)) { inTeam = true; continue; }
    if (!inTeam) continue;
    if (/^[A-Za-z0-9_-]+:/.test(line)) break;
    const m = line.match(/^  leader:\s*(.+?)\s*$/);
    if (m) return m[1].replace(/^["']|["']$/g, "");
  }
  return null;
}

function parseAgents(fm) {
  const lines = fm.split(/\r?\n/);
  const agents = [];
  let inAgents = false;
  let cur = null;
  let subList = null;
  for (const line of lines) {
    if (/^agents:\s*$/.test(line)) { inAgents = true; continue; }
    if (!inAgents) continue;
    if (/^[A-Za-z0-9_-]+:/.test(line)) break;
    const km = line.match(/^  -\s+key:\s*(.+?)\s*$/);
    if (km) {
      cur = { key: km[1].replace(/^["']|["']$/g, ""), name: null, skills: [], playbooks: [] };
      agents.push(cur);
      subList = null;
      continue;
    }
    if (!cur) continue;
    const nm = line.match(/^    name:\s*(.+?)\s*$/);
    if (nm) { cur.name = nm[1].replace(/^["']|["']$/g, ""); subList = null; continue; }
    if (/^    skills:\s*$/.test(line)) { subList = "skills"; continue; }
    if (/^    playbooks:\s*$/.test(line)) { subList = "playbooks"; continue; }
    if (/^    [A-Za-z0-9_-]+:/.test(line)) { subList = null; continue; }
    const item = line.match(/^      -\s+([A-Za-z0-9._/-]+)\s*$/);
    if (item && subList) cur[subList].push(item[1]);
  }
  return agents;
}

function parseRooms(fm) {
  const lines = fm.split(/\r?\n/);
  const rooms = [];
  let inRooms = false;
  let cur = null;
  let inMembers = false;
  let inDef = false;
  for (const line of lines) {
    if (/^rooms:\s*$/.test(line)) { inRooms = true; continue; }
    if (!inRooms) continue;
    if (/^[A-Za-z0-9_-]+:/.test(line)) break;
    const km = line.match(/^  -\s+key:\s*(.+?)\s*$/);
    if (km) {
      cur = { key: km[1].replace(/^["']|["']$/g, ""), name: null, members: [], defaultAgent: null };
      rooms.push(cur);
      inMembers = false; inDef = false;
      continue;
    }
    if (!cur) continue;
    const nm = line.match(/^    name:\s*(.+?)\s*$/);
    if (nm) { cur.name = nm[1].replace(/^["']|["']$/g, ""); inMembers = false; inDef = false; continue; }
    if (/^    members:\s*$/.test(line)) { inMembers = true; inDef = false; continue; }
    if (/^    defaultResponder:\s*$/.test(line)) { inMembers = false; inDef = true; continue; }
    if (/^    [A-Za-z0-9_-]+:/.test(line)) { inMembers = false; inDef = false; continue; }
    if (inMembers) {
      const m = line.match(/^      -\s+([A-Za-z0-9._-]+)\s*$/);
      if (m) cur.members.push(m[1]);
    } else if (inDef) {
      const da = line.match(/^      agent:\s*(.+?)\s*$/);
      if (da) cur.defaultAgent = da[1].replace(/^["']|["']$/g, "");
    }
  }
  return rooms;
}

function parseKeyedBlocks(fm, topKey, extraField) {
  const lines = fm.split(/\r?\n/);
  const items = [];
  let inBlock = false;
  let cur = null;
  for (const line of lines) {
    if (new RegExp(`^${topKey}:\\s*$`).test(line)) { inBlock = true; continue; }
    if (!inBlock) continue;
    if (/^[A-Za-z0-9_-]+:/.test(line)) break;
    const km = line.match(/^  -\s+key:\s*(.+?)\s*$/);
    if (km) {
      cur = { key: km[1].replace(/^["']|["']$/g, "") };
      items.push(cur);
      continue;
    }
    if (cur && extraField) {
      const em = line.match(new RegExp(`^    ${extraField}:\\s*(.+?)\\s*$`));
      if (em) cur[extraField] = em[1].replace(/^["']|["']$/g, "");
    }
  }
  return items;
}

const globalSeen = {
  id: new Map(),
  agentKey: new Map(),
  agentName: new Map(),
  roomKey: new Map(),
  roomName: new Map(),
  playbookKey: new Map(),
  routineKey: new Map(),
};

function recordUnique(bucket, val, source) {
  if (!val) return;
  if (globalSeen[bucket].has(val)) {
    errors.push(`${source}: duplicate ${bucket} '${val}' (also defined in ${globalSeen[bucket].get(val)})`);
  } else {
    globalSeen[bucket].set(val, source);
  }
}

function validateManifest(folderDir, kind) {
  const manifestName = kind === "team" ? "team.md" : "bot.md";
  const manifestPath = join(folderDir, manifestName);
  if (!existsSync(manifestPath)) {
    errors.push(`${folderDir}: missing ${manifestName}`);
    return;
  }
  const relManifest = manifestPath.slice(ROOT.length + 1);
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
  const idVal = parseScalar(fm, "id");
  recordUnique("id", idVal, relManifest);

  const agents = parseAgents(fm);
  if (kind === "bot") {
    if (agents.length !== 1) {
      errors.push(`${manifestPath}: bot.md must define exactly 1 agent, found ${agents.length}`);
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

  const agentKeys = new Set(agents.map((a) => a.key));
  const topSkillSet = new Set(topSkills);
  const playbooks = parseKeyedBlocks(fm, "playbooks", null);
  const playbookKeys = new Set(playbooks.map((p) => p.key));
  const rooms = parseRooms(fm);
  const routines = parseKeyedBlocks(fm, "routines", "agent");

  if (kind === "team") {
    const leader = parseTeamLeader(fm);
    if (!leader || !agentKeys.has(leader)) {
      errors.push(`${relManifest}: team.leader '${leader}' does not match any agents[].key`);
    }
  }
  for (const a of agents) {
    recordUnique("agentKey", a.key, relManifest);
    recordUnique("agentName", a.name, relManifest);
    for (const sk of a.skills) {
      if (!topSkillSet.has(sk)) errors.push(`${relManifest}: agent '${a.key}' references unknown skill '${sk}'`);
    }
    for (const pb of a.playbooks) {
      if (!playbookKeys.has(pb)) errors.push(`${relManifest}: agent '${a.key}' references unknown playbook '${pb}'`);
    }
  }
  for (const pb of playbooks) recordUnique("playbookKey", pb.key, relManifest);
  for (const r of rooms) {
    recordUnique("roomKey", r.key, relManifest);
    recordUnique("roomName", r.name, relManifest);
    for (const m of r.members) {
      if (!agentKeys.has(m)) errors.push(`${relManifest}: room '${r.key}' member '${m}' does not match any agents[].key`);
    }
    if (r.defaultAgent && !agentKeys.has(r.defaultAgent)) {
      errors.push(`${relManifest}: room '${r.key}' defaultResponder.agent '${r.defaultAgent}' does not match any agents[].key`);
    }
  }
  for (const rt of routines) {
    recordUnique("routineKey", rt.key, relManifest);
    if (!rt.agent || !agentKeys.has(rt.agent)) {
      errors.push(`${relManifest}: routine '${rt.key}' agent '${rt.agent}' does not match any agents[].key`);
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
