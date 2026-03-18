// src/render/particles.js
function withAlpha(color, alpha) {
  if (color.startsWith("rgba(")) {
    const parts = color
      .replace("rgba(", "")
      .replace(")", "")
      .split(",")
      .map((v) => v.trim());

    return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${alpha})`;
  }

  return color;
}

export function drawParticles(ctx, pool) {
  ctx.save();

  for (const p of pool.particles) {
    if (!p.active) continue;

    const alpha = Math.max(0, p.life / p.maxLife);

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(p.color, alpha);
    ctx.shadowColor = withAlpha(p.color, Math.max(alpha, 0.25));
    ctx.shadowBlur = 10;
    ctx.fill();
  }

  ctx.restore();
}