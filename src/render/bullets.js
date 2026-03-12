// src/render/bullets.js
export function drawBullets(ctx, pool) {
  ctx.save();
  ctx.fillStyle = "rgba(170, 245, 255, 0.9)";
  ctx.shadowColor = "rgba(120, 220, 255, 0.9)";
  ctx.shadowBlur = 10;

  for (const b of pool.bullets) {
    if (!b.active) continue;

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}