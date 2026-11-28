# cartoon-story-shorts — a free Claude skill

Make "weird true story" cartoon shorts with Claude: flat cartoon characters in a real 3D town, a fast narrator,
one-word captions. Every frame is rendered with code (three.js). No AI video generator.

## ⬇️ Download the skill (free)
**[cartoon-story-shorts.zip](https://github.com/qnfp/cartoon-story-shorts/raw/main/cartoon-story-shorts.zip)**

## Install (2 minutes)
1. Download the zip above.
2. Upload the zip in Claude's Skills settings
   (or in Claude Code: unzip into `~/.claude/skills/`).
3. Say: **"use the cartoon-story-shorts skill, make me a short about <a true story>"**.

## What you get
- The rule book: format, the 6 story beats, captions, voice speed — measured from 7 popular shorts.
- A 3D engine Claude builds any town or scene with (toon houses, ink outlines, cartoon characters, sky, rain, lights).
- Word timing for one-word captions (no paid transcription), sound + music template, render scripts.
- A full working example: `examples/iron-spike` (the lightning rod story).

## What you don't get
My stories, and no viral guarantee. Nobody can give you that. Your story does that part.

## Needs
Node 18+, Python 3, ffmpeg, Google Chrome, `npm i three playwright-core`. Optional: ElevenLabs for the voice.

Made by Creatorly · [YouTube video]([YOUTUBE LINK]) · if you want to join the community: https://www.skool.com/creatorlyai
