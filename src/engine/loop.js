export function startLoop(update, render) {
  let last = performance.now();
  let rafId = 0;

  function frame(now) {
    const dt = Math.min(0.033, (now - last) / 1000); // clamp to ~33ms
    last = now;

    update(dt, now);
    render(now);

    rafId = requestAnimationFrame(frame);
  }

  rafId = requestAnimationFrame(frame);

  // return a stop function
  return () => cancelAnimationFrame(rafId);
}