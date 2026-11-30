# Solo Bots

Add each solo bot in its own folder using BotMRR Markdown v2:

```text
bots/<slug>/
├── bot.md
├── README.md                     # optional
└── skills/<skill-name>/SKILL.md  # optional
```

Run `node scripts/validate.mjs` before pushing so every manifest passes OpenMausBot v2 rules and the public-sanitization check.
