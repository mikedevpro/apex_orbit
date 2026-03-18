# Apex Orbit

## 🎯 Project metadata

[![Status](https://img.shields.io/badge/status-experimental-8e44ad.svg)](./CHANGELOG.md)
[![CI](https://img.shields.io/github/actions/workflow/status/michaelnobles/apex-orbit/ci.yml?branch=main&label=CI)](https://github.com/michaelnobles/apex-orbit/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/v/release/michaelnobles/apex-orbit?display_name=tag&sort=semver)](https://github.com/michaelnobles/apex-orbit/releases)
[![Last Commit](https://img.shields.io/github/last-commit/michaelnobles/apex-orbit)](https://github.com/michaelnobles/apex-orbit/commits)
[![Code style: ESLint](https://img.shields.io/badge/code_style-ESLint-4B32C3.svg)](https://eslint.org/)
[![Node](https://img.shields.io/badge/node-18+-blue.svg)](https://nodejs.org)
[![Vite](https://img.shields.io/badge/vite-7.3.1-646CFF.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/react-19-61dafb.svg)](https://react.dev/)

`apex-orbit` is a lightweight 2D arena shooter built with **React + Vite** and the HTML5 Canvas API.

You control a ship at the center of a glowing circular arena, using smooth inertial movement, mouse aiming, and rapid fire.

## 🎯 At a glance

A compact, dependency-light browser game suitable for experimentation and learning game architecture.

**Apex Orbit** is a fast, arcade-style wave-avoidance shooter where momentum and timing matter more than raw speed.  
Built as a small, readable game codebase, it is designed to be easy to read, easy to tweak, and easy to extend.

| Category | Detail |
| --- | --- |
| Genre | Arcade survival shooter |
| Platform | Browser |
| Engine | React + Vite + Canvas |
| Frame loop | requestAnimationFrame + capped delta |
| Default score value | 100 points per enemy |

## 🎯 Table of Contents

Quick links for jump-start navigation while scanning the README.

- [🎯 At a glance](#at-a-glance)
- [🎯 Why this project](#why-this-project)
- [🎯 Gameplay](#gameplay)
- [🎯 Tech stack](#tech-stack)
- [🎯 Controls](#controls)
- [🎯 Quick start](#quick-start)
- [🎯 Scripts](#scripts)
- [🎯 Project layout](#project-layout)
- [🎯 Gameplay tuning](#gameplay-tuning)
- [🎯 Quick tuning cheat sheet](#quick-tuning-cheat-sheet)
- [🎯 Screenshots / Demo](#screenshots--demo)
- [🎯 Design notes](#design-notes)
- [🎯 Changelog](#changelog)
- [🎯 Roadmap](#roadmap)
- [🎯 Contributing](#contributing)
- [🎯 Contributing templates](#contributing-templates)
- [🎯 License](#license)
- [🎯 CI setup note](#ci-setup-note)

## 🎯 Why this project

What this codebase is for and what patterns you can learn from it.

- Demonstrates a compact browser game architecture with clear separation between systems
- Shows performant object pooling (`enemies`, `bullets`, `particles`) in a simple example
- Keeps gameplay logic and rendering modular so new game systems are easy to add

## 🎯 Gameplay

Your core in-game loop in one glance.

- Move with `W` to add forward thrust in the ship's facing direction
- Aim by moving your mouse
- Shoot with `Space`
- Avoid enemy contact and border hits
- After colliding with an enemy, press `R` to restart

Score increases by **100** for each enemy destroyed.

## 🎯 Tech stack

Technologies and tooling that power the build and runtime.

- Runtime: React 19 + Vite
- Rendering: 2D Canvas API
- Tooling: ESLint 9, Vite preview/build scripts
- Language: JavaScript (ES modules)

## 🎯 Quick start

Commands to run the game locally from a clean clone.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Open the printed local URL (usually `http://localhost:5173`).

You can also run production flow:

```bash
npm run build
npm run preview
```

## 🎯 Scripts

Useful package scripts for day-to-day development.

- `npm run dev` – start local development server with hot reload
- `npm run build` – generate production build
- `npm run preview` – preview production build locally
- `npm run lint` – run ESLint

## 🎯 Controls

Input mapping used during play and for testing.

- `W`: apply thrust
- `Space`: fire
- `R`: restart after game over
- Mouse move: aim the ship toward pointer

## 🎯 Project layout

Where to look first when you want to understand or modify behavior.

- [src/main.jsx](./src/main.jsx): app entry point and React root mount
- [src/App.jsx](./src/App.jsx): full-screen canvas host, resize handler, and game lifecycle
- [src/engine/game.js](./src/engine/game.js): main game coordinator and state flow
- [src/engine/loop.js](./src/engine/loop.js): `requestAnimationFrame` loop with capped delta
- [src/engine/input.js](./src/engine/input.js): keyboard/mouse input handling
- [src/engine/collision.js](./src/engine/collision.js): circle overlap checks
- [src/entities/ship.js](./src/entities/ship.js): movement physics and ship constants
- [src/entities/bullets.js](./src/entities/bullets.js): bullet pooling and updates
- [src/entities/enemies.js](./src/entities/enemies.js): enemy pooling, spawn schedule, and chase behavior
- [src/entities/particles.js](./src/entities/particles.js): particle pooling and decay
- [src/render](./src/render): arena, ship, bullets, enemies, and particles rendering

## 🎯 Gameplay tuning

The knobs for pacing, pressure, and feel are all in these systems.

Most knobs are in entity/render modules:

| System | Location | What it controls |
| --- | --- | --- |
| Ship speed | `src/entities/ship.js` | `thrust`, `drag`, `maxSpeed`, `radius` |
| Firing cadence | `src/engine/game.js` | `fireRate` |
| Enemy cadence/scale | `src/entities/enemies.js` | `spawnInterval`, `speed` range |
| Bullet lifespan/speed | `src/entities/bullets.js` | `life`, `speed` |
| Particle effects | `src/entities/particles.js` | burst size, speeds, colors, life, radius |

### 🎯 Quick Tuning Cheat Sheet

Starter adjustments for rapid iteration without digging through code.

Paste these ideas when balancing gameplay:

- Slower movement: reduce `ship.thrust` and/or `ship.maxSpeed` in `src/entities/ship.js`
- Snappier evasive feel: lower `ship.drag` (for example, `0.97`)
- More firepower: increase `fireRate` in `src/engine/game.js`
- More pressure: reduce `spawnInterval` in `src/entities/enemies.js`
- Tougher enemies: increase the `speed` range in `spawnEnemy` defaults
- Faster cleanup: lower `life` in `src/entities/bullets.js`
- Flashier feedback: tune `count` and `lifeMax` values in `spawnBurst` calls in `src/engine/game.js`

## 🎯 Screenshots / Demo

Section for release media and visual snapshots.

Use this section to keep a visual history for each release:

### Gameplay demo

![Gameplay demo](./public/media/demo.gif)

### What to upload

- A short GIF or MP4 of a 10–20 second match
- Screenshot of the HUD at game over state
- Optional: tuned parameter screenshot from `README` cheat sheet

> Keep media in `public/media/` so local docs links resolve.
> `public/media/demo.gif` is a placeholder. Replace it with a real gameplay recording (for example, upload a short GIF and overwrite this file) before publishing.

## 🎯 Design notes

Implementation choices that explain why the game behaves the way it does.

- **Object pooling**  
  Bullets, enemies, and particles use fixed-size pools to reduce per-frame allocations and GC pressure.
- **Input model**
  `createInput` attaches listeners once when the game starts and tears them down on cleanup.
- **Arena handling**  
  Exiting the arena triggers a wall flash effect and clamps the ship back inside with reduced velocity.
- **Delta handling**  
  Frame delta is clamped in the loop to avoid extreme jumps on tab re-focus.

## 🎯 Contributing

Where to make safe, focused changes and keep reviews simple.

1. Keep changes targeted to one behavior (input, movement, spawn logic, render style).
2. Keep gameplay constants near the relevant system (`ship`, `enemies`, `bullets`, `particles`).
3. Preserve the `engine`/`entities`/`render` separation unless changing scope.
4. Run `npm run lint` before sharing changes.

### 🎯 Contributing Templates

Use the project templates to file feedback or propose updates consistently.

- Issue templates: [bug_report.md](./.github/ISSUE_TEMPLATE/bug_report.md), [feature_request.md](./.github/ISSUE_TEMPLATE/feature_request.md)
- PR template: [pull_request_template.md](./.github/pull_request_template.md)

## 🎯 Roadmap

Planned improvements and features the project could grow into next.

1. Add difficulty scaling (spawn rate and speed ramp with time/score)
2. Add multiple enemy types and simple health/boss states
3. Add mobile/touch input support
4. Add SFX and background music hooks
5. Persist high scores (local storage or backend)

## 🎯 Changelog

Version-level history of notable updates.

See [CHANGELOG.md](./CHANGELOG.md) for release notes and version history.

## 🎯 License

Legal clarity to share before distribution.

This project does not include an explicit license file yet. Add a `LICENSE` file if you plan to distribute or publish.

## 🎯 CI setup note

How to point the status badge and workflow to your own repository.

The CI badge is configured for `michaelnobles/apex-orbit`.
If you fork this repo, replace:
- the badge path `michaelnobles/apex-orbit` with your own `owner/repo`
- the branch parameter `main` if your default branch differs
