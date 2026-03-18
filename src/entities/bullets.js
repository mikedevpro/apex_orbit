// src/entities/bullets.js
export function createBulletPool(size = 80) {
  const bullets = Array.from({ length: size }, () => ({
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    life: 0,
    radius: 3,
  }));

  return {
    bullets,
    next: 0,
  };
}

export function spawnBullet(pool, {
  x,
  y,
  angle,
  shipVx = 0,
  shipVy = 0,
  speed = 1050,
  life = 0.9,
  offset = 18,
}) {
  const b = pool.bullets[pool.next];
  pool.next = (pool.next + 1) % pool.bullets.length;

  b.active = true;
  b.life = life;

  // Spawn slightly in front of ship
  b.x = x + Math.cos(angle) * offset;
  b.y = y + Math.sin(angle) * offset;

  // Bullet inherits some ship velocity (feels good)
  b.vx = Math.cos(angle) * speed + shipVx * 0.25;
  b.vy = Math.sin(angle) * speed + shipVy * 0.25;

  return b;
}

export function updateBullets(pool, dt, arena) {
  const limit = arena.radius;

  for (const b of pool.bullets) {
    if (!b.active) continue;

    b.life -= dt;
    if (b.life <= 0) {
      b.active = false;
      continue;
    }

    b.x += b.vx * dt;
    b.y += b.vy * dt;

    // Deactivate if outside arena (with small margin)
    const dx = b.x - arena.x;
    const dy = b.y - arena.y;
    const dist = Math.hypot(dx, dy);
    if (dist > limit + 40) {
      b.active = false;
    }
  }
}  