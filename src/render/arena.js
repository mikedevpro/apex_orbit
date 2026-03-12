export function createArena({
  x,
  y,
  radius,
  baseGlow = 18,
  baseWidth = 3,
  pulseAmp = 0.35,
  pulseSpeed = 0.8,
  hitFlashMs = 140,
} = {}) {
  return {
    x,
    y,
    radius,
    baseGlow,
    baseWidth,
    pulseAmp,
    pulseSpeed,
    hitFlashMs,
    hitUntil: 0,
  };
}

export function triggerArenaHit(arena, nowMs) {
  arena.hitUntil = Math.max(arena.hitUntil, nowMs + arena.hitFlashMs);
}

export function drawArena(ctx, arena, nowMs) {
  const t = nowMs / 1000;

  const pulse = 1 + Math.sin(t * Math.PI * 2 * arena.pulseSpeed) * arena.pulseAmp;
  const hit = nowMs < arena.hitUntil
    ? 1 + (arena.hitUntil - nowMs) / arena.hitFlashMs
    : 1;

  const glow = arena.baseGlow * pulse * hit;
  const width = arena.baseWidth * pulse * (0.9 + 0.4 * (hit - 1));

  ctx.save();

  // Outer glow
  ctx.beginPath();
  ctx.arc(arena.x, arena.y, arena.radius, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(120, 220, 255, 0.25)";
  ctx.lineWidth = width * 2.4;
  ctx.shadowColor = "rgba(120, 220, 255, 0.95)";
  ctx.shadowBlur = glow;
  ctx.stroke();

  // Crisp inner ring
  ctx.beginPath();
  ctx.arc(arena.x, arena.y, arena.radius, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(170, 245, 255, 0.9)";
  ctx.lineWidth = width;
  ctx.shadowBlur = glow * 0.35;
  ctx.stroke();

  ctx.restore();
}