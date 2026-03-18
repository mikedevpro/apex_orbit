import { startLoop } from "./loop";
import { createInput } from "./input";
import { circlesOverlap } from "./collision";

import { createArena, drawArena, triggerArenaHit } from "../render/arena";
import { drawShip, drawThruster } from "../render/ship";
import { drawBullets } from "../render/bullets";
import { drawEnemies } from "../render/enemies";
import { drawParticles } from "../render/particles";

import { createShip, updateShip } from "../entities/ship";
import { createBulletPool, spawnBullet, updateBullets } from "../entities/bullets";
import { createEnemyPool, updateEnemies, updateEnemySpawner } from "../entities/enemies";
import { createParticlePool, spawnBurst, updateParticles } from "../entities/particles";

export function startGame(canvas) {
  const ctx = canvas.getContext("2d");

  const arena = createArena({
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 320,
  });

  const { input, destroy } = createInput(canvas);

  let ship;
  let bulletPool;
  let enemyPool;
  let particlePool;
  let fireCooldown;
  let score;
  let gameOver;
  let playerDeathBurstDone;

  const fireRate = 12;

  function resetGame() {
    ship = createShip(arena.x, arena.y);
    bulletPool = createBulletPool(90);
    enemyPool = createEnemyPool(40);
    particlePool = createParticlePool(300);

    fireCooldown = 0;
    score = 0;
    gameOver = false;
    playerDeathBurstDone = false;
  }

  resetGame();

  function constrainToArena(ship, arena, nowMs) {
    const dx = ship.x - arena.x;
    const dy = ship.y - arena.y;
    const dist = Math.hypot(dx, dy);

    const limit = arena.radius - ship.radius;
    if (dist <= limit) return;

    triggerArenaHit(arena, nowMs);

    const nx = dx / dist;
    const ny = dy / dist;

    ship.x = arena.x + nx * limit;
    ship.y = arena.y + ny * limit;

    ship.vx *= 0.82;
    ship.vy *= 0.82;
  }

  function handleBulletEnemyCollisions() {
    for (const b of bulletPool.bullets) {
      if (!b.active) continue;

      for (const e of enemyPool.enemies) {
        if (!e.active) continue;

        if (circlesOverlap(b, e)) {
          b.active = false;
          e.active = false;
          score += 100;

          spawnBurst(particlePool, {
            x: e.x,
            y: e.y,
            count: 16,
            speedMin: 70,
            speedMax: 240,
            lifeMin: 0.2,
            lifeMax: 0.55,
            radiusMin: 1.5,
            radiusMax: 3.2,
            color: "rgba(255, 120, 160, 1)",
          });

          break;
        }
      }
    }
  }

  function handleShipEnemyCollisions() {
    for (const e of enemyPool.enemies) {
      if (!e.active) continue;

      if (circlesOverlap(ship, e)) {
        gameOver = true;

        if (!playerDeathBurstDone) {
          spawnBurst(particlePool, {
            x: ship.x,
            y: ship.y,
            count: 28,
            speedMin: 90,
            speedMax: 320,
            lifeMin: 0.3,
            lifeMax: 0.8,
            radiusMin: 2,
            radiusMax: 4.5,
            color: "rgba(170, 245, 255, 1)",
          });

          playerDeathBurstDone = true;
        }

        break;
      }
    }
  }

  function update(dt, nowMs) {
    arena.x = canvas.width / 2;
    arena.y = canvas.height / 2;

    if (gameOver) {
      updateParticles(particlePool, dt);

      if (input.keys.r) {
        resetGame();
      }

      return;
    }

    updateShip(ship, dt, input);
    constrainToArena(ship, arena, nowMs);

    fireCooldown = Math.max(0, fireCooldown - dt);

    if (input.keys.space && fireCooldown === 0) {
      spawnBullet(bulletPool, {
        x: ship.x,
        y: ship.y,
        angle: ship.angle,
        shipVx: ship.vx,
        shipVy: ship.vy,
      });

      fireCooldown = 1 / fireRate;
    }

    updateBullets(bulletPool, dt, arena);
    updateEnemySpawner(enemyPool, dt, arena);
    updateEnemies(enemyPool, dt, ship);
    updateParticles(particlePool, dt);

    handleBulletEnemyCollisions();
    handleShipEnemyCollisions();
  }

  function renderHud() {
    ctx.save();
    ctx.fillStyle = "rgba(170, 245, 255, 0.9)";
    ctx.font = "20px Arial";
    ctx.shadowColor = "rgba(120, 220, 255, 0.8)";
    ctx.shadowBlur = 10;
    ctx.fillText(`Score: ${score}`, 24, 36);

    if (gameOver) {
      ctx.textAlign = "center";
      ctx.font = "36px Arial";
      ctx.fillText("GAME OVER", canvas.width / 2, 60);
      ctx.font = "18px Arial";
      ctx.fillText("Press R to restart", canvas.width / 2, 92);
    }

    ctx.restore();
  }

  function render(nowMs) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawArena(ctx, arena, nowMs);
    drawBullets(ctx, bulletPool);
    drawEnemies(ctx, enemyPool, nowMs);
    drawParticles(ctx, particlePool);

    if (!gameOver) {
      drawThruster(ctx, ship, input.keys.w ? 1.0 : 0.0);
      drawShip(ctx, ship, nowMs);
    }

    renderHud();
  }

  const stopLoop = startLoop(update, render);

  return () => {
    stopLoop?.();
    destroy?.();
  };
}