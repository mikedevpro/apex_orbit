// src/entities/ship.js
export function createShip(x, y) {
  return {
    x,
    y,
    vx: 0,
    vy: 0,
    angle: 0,          // radians
    radius: 14,        // collision size
    thrust: 900,       // px/s^2 (tweak)
    drag: 0.985,       // 0..1 (tweak)
    maxSpeed: 780,     // px/s (tweak)
  };
}

export function updateShip(ship, dt, input) {
  // Aim at mouse (if mouse exists)
  if (input.mouse.has) {
    const dx = input.mouse.x - ship.x;
    const dy = input.mouse.y - ship.y;
    ship.angle = Math.atan2(dy, dx);
  }

  // Thrust forward with W
  if (input.keys.w) {
    const ax = Math.cos(ship.angle) * ship.thrust;
    const ay = Math.sin(ship.angle) * ship.thrust;
    ship.vx += ax * dt;
    ship.vy += ay * dt;
  }

  // Drag (space-ish)
  ship.vx *= Math.pow(ship.drag, dt * 60);
  ship.vy *= Math.pow(ship.drag, dt * 60);

  // Clamp speed
  const speed = Math.hypot(ship.vx, ship.vy);
  if (speed > ship.maxSpeed) {
    const s = ship.maxSpeed / speed;
    ship.vx *= s;
    ship.vy *= s;
  }

  // Integrate position
  ship.x += ship.vx * dt;
  ship.y += ship.vy * dt;
}