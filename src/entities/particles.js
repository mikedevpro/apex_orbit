// src/entities/particles.js
export function createParticlePool(size = 200) {
  const particles = Array.from({ length: size }, () => ({
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    life: 0,
    maxLife: 0,
    radius: 2,
    color: "rgba(255,255,255,1)",
  }));

  return {
    particles,
    next: 0,
  };
}

export function spawnBurst(pool, {
  x,
  y,
  count = 14,
  speedMin = 80,
  speedMax = 260,
  lifeMin = 0.2,
  lifeMax = 0.6,
  radiusMin = 1.5,
  radiusMax = 3.5,
  color = "rgba(255, 120, 160, 1)",
}) {
  for (let i = 0; i < count; i++) {
    const p = pool.particles[pool.next];
    pool.next = (pool.next + 1) % pool.particles.length;

    const angle = Math.random() * Math.PI * 2;
    const speed = speedMin + Math.random() * (speedMax - speedMin);
    const life = lifeMin + Math.random() * (lifeMax - lifeMin);
    const radius = radiusMin + Math.random() * (radiusMax - radiusMin);

    p.active = true;
    p.x = x;
    p.y = y;
    p.vx = Math.cos(angle) * speed;
    p.vy = Math.sin(angle) * speed;
    p.life = life;
    p.maxLife = life;
    p.radius = radius;
    p.color = color;
  }
}

export function updateParticles(pool, dt) {
  for (const p of pool.particles) {
    if (!p.active) continue;

    p.life -= dt;
    if (p.life <= 0) {
      p.active = false;
      continue;
    }

    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // light damping
    p.vx *= Math.pow(0.985, dt * 60);
    p.vy *= Math.pow(0.985, dt * 60);
  }
}
