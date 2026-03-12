import { useEffect, useRef } from "react";
import { startGame } from "./engine/game";

export default function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const stop = startGame(canvas);

    return () => {
      window.removeEventListener("resize", resize);
      stop?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: "block",
        width: "100vw",
        height: "100vh",
        background: "black",
      }}
    />
  );
}