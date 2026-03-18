// src/entities/enemies.js
export function createEnemyPool(size = 40) {
  const enemies = Array.from({ length: size }, () => ({
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    radius: 16,
    speed: 120,
  }));

  return {
    enemies,
    next: 0,
    spawnTimer: 0,
    spawnInterval: 1.25, // seconds
  };
}

export function spawnEnemy(pool, arena) {
  const e = pool.enemies[pool.next];
  pool.next = (pool.next + 1) % pool.enemies.length;

  const angle = Math.random() * Math.PI * 2;
  const spawnRadius = arena.radius - 24;

  e.active = true;
  e.radius = 14 + Math.random() * 10;
  e.speed = 80 + Math.random() * 60;

  e.x = arena.x + Math.cos(angle) * spawnRadius;
  e.y = arena.y + Math.sin(angle) * spawnRadius;

  e.vx = 0;
  e.vy = 0;

  return e;
}

export function updateEnemies(pool, dt, ship) {
  for (const e of pool.enemies) {
    if (!e.active) continue;

    const dx = ship.x - e.x;
    const dy = ship.y - e.y;
    const dist = Math.hypot(dx, dy) || 1;

    const nx = dx / dist;
    const ny = dy / dist;

    // Simple steering toward player
    e.vx = nx * e.speed;
    e.vy = ny * e.speed;

    e.x += e.vx * dt;
    e.y += e.vy * dt;
  }
}

export function updateEnemySpawner(pool, dt, arena) {
  pool.spawnTimer -= dt;

  if (pool.spawnTimer <= 0) {
    spawnEnemy(pool, arena);
    pool.spawnTimer = pool.spawnInterval;
  }
}