---
tags: [skill-creator]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

the hammer in this is meant to be enormous and it feels like a pool noodle. can you give it real weight when it hits the crates and golems? keep walk speed, damage, reach, total swing time and the frame the hit lands on exactly as they are, no sound, and only touch game.js. my tests need createGame, step and draw exported and g.player.x, g.player.f, g.targets[].hp and .x to keep working. pausing the action on a hit is fine.

Input files: game.js, index.html
