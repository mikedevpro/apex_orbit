// src/render/ship.js
export function drawShip(ctx, ship, nowMs) {
  const pulse = 1 + Math.sin((nowMs / 1000) * Math.PI * 2 * 2.2) * 0.03;

  ctx.save();
  ctx.translate(ship.x, ship.y);
  ctx.rotate(ship.angle);

  // Glow
  ctx.shadowColor = "rgba(120, 220, 255, 0.9)";
  ctx.shadowBlur = 18;

  // Ship triangle (vector style)
  const r = ship.radius * pulse;
  ctx.beginPath();
  ctx.moveTo(r * 1.2, 0);
  ctx.lineTo(-r * 0.9, r * 0.7);
  ctx.lineTo(-r * 0.6, 0);
  ctx.lineTo(-r * 0.9, -r * 0.7);
  ctx.closePath();

  ctx.strokeStyle = "rgba(170, 245, 255, 0.95)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Inner accent
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(120, 220, 255, 0.35)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();
}

export function drawThruster(ctx, ship, intensity = 0.0) {
  if (intensity <= 0) return;

  ctx.save();
  ctx.translate(ship.x, ship.y);
  ctx.rotate(ship.angle);

  ctx.shadowColor = "rgba(120, 220, 255, 0.9)";
  ctx.shadowBlur = 14;

  const r = ship.radius;
  const len = (r * 1.6) * intensity;

  ctx.beginPath();
  ctx.moveTo(-r * 1.0, 0);
  ctx.lineTo(-r * 1.0 - len, r * 0.35);
  ctx.lineTo(-r * 0.65, 0);
  ctx.lineTo(-r * 1.0 - len, -r * 0.35);
  ctx.closePath();

  ctx.fillStyle = "rgba(120, 220, 255, 0.22)";
  ctx.fill();

  ctx.strokeStyle = "rgba(170, 245, 255, 0.55)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();
}