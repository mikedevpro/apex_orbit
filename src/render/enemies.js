// src/render/enemies.js
export function drawEnemies(ctx, pool, nowMs) {
  const pulse = 1 + Math.sin((nowMs / 1000) * Math.PI * 2 * 1.8) * 0.05;

  ctx.save();

  for (const e of pool.enemies) {
    if (!e.active) continue;

    const r = e.radius * pulse;

    ctx.beginPath();
    ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 120, 160, 0.95)";
    ctx.lineWidth = 2;
    ctx.shadowColor = "rgba(255, 80, 140, 0.9)";
    ctx.shadowBlur = 16;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(e.x, e.y, r * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 120, 160, 0.2)";
    ctx.fill();
  }

  ctx.restore();
} 