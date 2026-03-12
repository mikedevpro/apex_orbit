import { startLoop } from "./loop";
import { createInput } from "./input";
import { createArena, drawArena, triggerArenaHit } from "../render/arena";
import { createShip, updateShip } from "../entities/ship";
import { drawShip, drawThruster } from "../render/ship";
import { createBulletPool, spawnBullet, updateBullets } from "../entities/bullets";
import { drawBullets } from "../render/bullets";

export function startGame(canvas) {
  const ctx = canvas.getContext("2d");

  const arena = createArena({
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 320,
  });

  const ship = createShip(arena.x, arena.y);
  const bulletPool = createBulletPool(90);
  let fireCooldown = 0;
  const fireRate = 12; // bullets/sec (tweak)

  const { input, destroy } = createInput(canvas);

  function constrainToArena(ship, arena, nowMs) {
    const dx = ship.x - arena.x;
    const dy = ship.y - arena.y;
    const dist = Math.hypot(dx, dy);

    // keep ship fully inside (account for ship radius)
    const limit = arena.radius - ship.radius;
    if (dist <= limit) return;

    triggerArenaHit(arena, nowMs);

    // clamp back inside
    const nx = dx / dist;
    const ny = dy / dist;
    ship.x = arena.x + nx * limit;
    ship.y = arena.y + ny * limit;

    // damp velocity a bit on impact
    ship.vx *= 0.82;
    ship.vy *= 0.82;
  }

  function update(dt, nowMs) {
    // keep arena centered on resize
    arena.x = canvas.width / 2;
    arena.y = canvas.height / 2;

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

    updateShip(ship, dt, input);
    constrainToArena(ship, arena, nowMs);
  }

  function render(nowMs) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawArena(ctx, arena, nowMs);
    drawBullets(ctx, bulletPool);
    drawThruster(ctx, ship, input.keys.w ? 1.0 : 0.0);
    drawShip(ctx, ship, nowMs);
  }

  const stopLoop = startLoop(update, render);

  // stop cleanup
  return () => {
    stopLoop?.();
    destroy?.();
  };
}
