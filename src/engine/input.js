// src/engine/input.js
export function createInput(canvas) {
  const input = {
    keys: { w: false, space: false, r: false },
    mouse: { x: 0, y: 0, has: false },
  };

  function onKeyDown(e) {
    if (e.code === "KeyW") input.keys.w = true;

    if (e.code === "Space") {
      input.keys.space = true;
      e.preventDefault();
    }

    if (e.code === "KeyR") {
      input.keys.r = true;
    }
  }

  function onKeyUp(e) {
    if (e.code === "KeyW") input.keys.w = false;
    if (e.code === "Space") input.keys.space = false;
    if (e.code === "KeyR") input.keys.r = false;
  }
  
  function onMouseMove(e) {
    const rect = canvas.getBoundingClientRect();
    input.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
    input.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
    input.mouse.has = true;
  }
  function onMouseLeave() {
    input.mouse.has = false;
  }

  window.addEventListener("keydown", onKeyDown, { passive: false });
  window.addEventListener("keyup", onKeyUp);
  canvas.addEventListener("mousemove", onMouseMove);
  canvas.addEventListener("mouseleave", onMouseLeave);

  const destroy = () => {
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    canvas.removeEventListener("mousemove", onMouseMove);
    canvas.removeEventListener("mouseleave", onMouseLeave);
  };

  return { input, destroy };
}