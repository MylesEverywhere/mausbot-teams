# mausbot-teams

Portable OpenMausBot departments and solo bots in **BotMRR Markdown v2** format for 1-click GitHub import.

## 1-Click Import in OpenMausBot

In **OpenMausBot**, click **`+` -> Import -> From GitHub link** and paste any folder link below:

| Kind | Name | Import Link | Agents |
| :--- | :--- | :--- | ---: |
| Team | **SVGM Artifact Studio** | `https://github.com/MylesEverywhere/mausbot-teams/tree/main/teams/svgm-artifact-studio` | 5 |
| Team | **Investor Room Studio** *(Specialist Reference, superseded by SVGM Artifact Studio)* | `https://github.com/MylesEverywhere/mausbot-teams/tree/main/teams/investor-room-studio` | 5 |
| Team | **Video Studio** | `https://github.com/MylesEverywhere/mausbot-teams/tree/main/teams/video-studio` | 5 |
| Solo Bot | **Rig Operator** | `https://github.com/MylesEverywhere/mausbot-teams/tree/main/bots/rig-operator` | 1 |

## Repository Structure

```text
mausbot-teams/
├── bots/                         # Solo bots: bots/<slug>/bot.md (+ skills/)
│   └── rig-operator/
│       ├── bot.md                # BotMRR v2 manifest + full 11-section Chief of Staff kit
│       ├── README.md
│       └── skills/               # 11 shop-law SKILL.md modules + declared skillFiles
├── teams/                        # Departments: teams/<slug>/team.md (+ skills/)
│   └── video-studio/
│       ├── team.md               # BotMRR v2 manifest + full 11-section Chief of Staff kit
│       ├── README.md
│       └── skills/
│           ├── resolve-pilot/SKILL.md
│           └── svgm-video-laws/SKILL.md
└── scripts/
    └── validate.mjs              # Schema, skill, and public-sanitization gate
```

## Security & Portability Contract

This repository is **public** so OpenMausBot can import templates directly from GitHub without tokens. No personal filesystem paths, private volume names, Tailscale hostnames, emails, or secrets belong in this repository. Local workspace bindings live only in private notes on the user's machine.

## Validate Locally

```bash
node scripts/validate.mjs
```
