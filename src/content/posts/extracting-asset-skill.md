---
title: From Zero to My 3rd Game: How 1 Agent Skill Lets AI Manage My Game Assets
date: 2026-11-24
summary: After shipping 3 web games with AI, I actually started moving slower — all my 3D models and polished UI feel were trapped inside old codebases. So I built an open-source Agent Skill (extracting-asset-skill) with Universal Base + Style Packs, line-number CLI search, and a Zero-PNG live showroom.
tags: Indie Games, AI Agents, Open Source
emoji: 🏝️
accent: amber
---

![From Zero to My 3rd Game — extracting-asset-skill](./images/extracting-asset-skill/cover.jpg)

## 1. Why I Built This

There's an ironic trap when building games with AI: after finishing your 1st game, you feel unstoppable. By your 3rd game, you're somehow moving slower.

Why? Because everything you painstakingly polished before — like the pure-code Three.js miniature buildings in **Drift Diary**, or the springy button feel, scene transitions, and spotlight onboarding in **DNA EVOLUTION** — gets locked away inside old project folders.

Every new game starts to feel like a gamble: if the AI nails what you want on the first try, great; if not, you're rebuilding from scratch. So I asked myself: *why not turn those battle-tested assets into a reusable library?*

After shipping 3 web games, I paused and turned "extracting reusable assets from finished projects" into a dedicated Agent Skill: **`extracting-asset-skill`**.

There are plenty of guides on writing `SKILL.md` files, but most only cover text workflows. Mine focuses on one thing: **turning every game you finish into a compounding AI arsenal.**

---

## 2. What Is It?

In one sentence: it's an Agent Skill that extracts core assets from old games into a universal, human-readable, AI-searchable asset library — designed for continuous, incremental maintenance.

Whenever I love the UI feel or procedural 3D models from a past game, I run `extracting-asset-skill` to pull them out into a clean library that both humans and AI agents can browse effortlessly.

**What if two games have completely different art styles?**

Great question. You can't force-fit mismatched styles and materials together, so I split every asset into two strict layers: **Universal Base + Style Pack**.

---

## 3. How It Works

The core idea is simple: scan the project, confirm what to extract, and completely decouple the **universal skeleton** from **game-specific styling**. It does 4 key things:

1. **Alignment Before Action (Step 0)** — Silently scans the old codebase to separate high-value reusable assets from project glue code. Before writing a single file, it confirms the extraction scope, whether to merge into an existing domain library, and the long-term maintenance path.
2. **Universal Base + Style Pack Decoupling** — Splits pure logic skeletons (`templates/`) from visual skins (`styles/<id>/`) and strips out business-specific dependencies. For example, I extracted the spring buttons, terminal transitions, and spotlight tutorials from *DNA EVOLUTION* into a universal base, and isolated its palette into an `enamel-lab` skin. Switching art styles for the next game requires changing zero lines of JS.
3. **Line-Number CLI Search (Zero Blind Scanning)** — Every asset library auto-generates `assets-catalog.json` + `search_assets.py`. The AI queries the index first to grab exact file paths and line numbers (e.g., `L78`), reads only what it needs, and uses `--sync-lines` to guarantee zero broken paths. In *Drift Diary*, this manages 44 UV-less procedural Three.js 3D components — completely eliminating context window bloat.
4. **Zero-PNG Live Interactive Showroom (`showroom/gallery.html`)** — Not a single `.png` screenshot is stored in the repo. Humans get a live browser preview page pointing directly to the real source code — tweak one line, hit refresh, spin 3D models 360°, and click buttons to test their feel live. Meanwhile, the AI only ever reads the JSON index with zero context overhead.

![Agent Skills Workflow](./images/extracting-asset-skill/workflow.jpg)

> Now I maintain everything in one local central library: 3D with 3D, UI with UI, compounding by domain. I'm increasingly convinced that in the AI era of indie game dev, the real moat isn't "writing one fancy prompt" — it's whether every finished game compounds into the foundation for your next one.

---

## Showcase

All 44 procedural 3D assets extracted from my 3rd game, *Drift Diary*, archived and searchable in one click:

![44 procedural 3D assets from Drift Diary](./images/extracting-asset-skill/3d-assets.jpg)

Universal UI base extracted from my 2nd and 3rd games, supporting instant switching between `enamel-lab` and `cozy-glass` skins:

![Universal UI base with instant skin switching](./images/extracting-asset-skill/ui-skins.png)

---

## 4. How to Use It

I've open-sourced `extracting-asset-skill` on GitHub:

- Repository: [elysianx138/awesome-extracting-asset-skill](https://github.com/elysianx138/awesome-extracting-asset-skill)

Or simply send this prompt to any AI agent that supports Skills:

```text
Please install the Skill from this repo: https://github.com/elysianx138/awesome-extracting-asset-skill
```

If you're also building games or indie projects with AI, how are you reusing old code across projects without blowing up your context window? Feel free to reach out on [X (@Elysianx1f)](https://x.com/Elysianx1f) — I'd love to compare workflows!
