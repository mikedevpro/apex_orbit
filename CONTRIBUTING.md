# Contributing to Apex Orbit

Thanks for helping improve this project.

## Getting started

1. Fork the repository and create a new branch for your changes.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app locally:
   ```bash
   npm run dev
   ```

## Suggested workflow

- Keep edits scoped to the gameplay system you are changing:
  - `src/engine/*` for loop/input/game orchestration
  - `src/entities/*` for movement, spawn, and simulation constants
  - `src/render/*` for visual behavior
- Run `npm run lint` before opening a PR.
- Keep naming, style, and module boundaries consistent with existing files.

## Change categories

### Bug fixes
- Reproduce with steps and expected behavior.
- Confirm the same area (collision, movement, input, bullets, or rendering) is affected.

### Gameplay balance changes
- Update one tuning constant at a time.
- Include before/after numbers in your PR description (e.g. `fireRate: 12 -> 14`).

### Feature additions
- Add the new constant/config near the related entity module.
- Update `README.md` gameplay notes and tuning table if player-facing behavior changes.

## Code expectations

- Prefer pure helper functions for math updates and avoid duplicating logic.
- Preserve game loop determinism where practical.
- Keep pooled object counts in sync with gameplay feel (`createBulletPool`, `createEnemyPool`, `createParticlePool`).

## Reporting issues

When opening an issue:

- Describe steps to reproduce.
- Include platform/browser and input method.
- Attach short recordings or screenshots for gameplay regressions.

## Commit message format

Use short, focused commit messages, for example:

- `chore: update enemy spawn interval`
- `fix: clamp ship wall collision behavior`
- `feat: add mobile touch controls`

