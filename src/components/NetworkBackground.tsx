import { useEffect, useRef } from "react";
import type { Theme } from "../App";

const DARK_PALETTE = [
  [255, 255, 255],
  [255, 40, 140],
  [0, 200, 255],
  [150, 80, 255],
  [255, 40, 140],
  [0, 200, 255],
];

const LIGHT_PALETTE = [
  [71, 85, 105],
  [5, 150, 105],
  [2, 132, 199],
  [99, 102, 241],
  [5, 150, 105],
  [2, 132, 199],
];

export default function NetworkBackground({ theme }: { theme: Theme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<Theme>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const safeCanvas = canvas as HTMLCanvasElement;
    const safeContext = context as CanvasRenderingContext2D;

    let W = 0, H = 0, dpr = 1;
    const nodes: {
      x: number; y: number; vx: number; vy: number;
      ci: number; r: number;
    }[] = [];
    const mouse = { x: 0, y: 0, active: false };
    const LINK = 130, RADIUS = 230;

    function makeNode() {
      const a = Math.random() * Math.PI * 2;
      const s = 0.15 + Math.random() * 0.35;
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        ci: Math.floor(Math.random() * DARK_PALETTE.length),
        r: 1 + Math.random() * 1.5,
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      safeCanvas.width = W * dpr;
      safeCanvas.height = H * dpr;
      safeContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(150, Math.floor((W * H) / 9000));
      while (nodes.length < n) nodes.push(makeNode());
      nodes.length = n;
    }

    function setPointer(e: PointerEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }
    function clearPointer() {
      mouse.active = false;
    }

    window.addEventListener("pointermove", setPointer);
    window.addEventListener("pointerdown", setPointer);
    window.addEventListener("pointerleave", clearPointer);
    window.addEventListener("blur", clearPointer);
    window.addEventListener("resize", resize);

    let t = 0;
    let raf = 0;

    function frame() {
      const isDark = themeRef.current === "dark";
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const targetRgb = isDark ? [255, 255, 255] : [15, 23, 42];

      t += 0.004;
      let hx = mouse.x, hy = mouse.y;
      if (!mouse.active) {
        hx = W * (0.5 + 0.35 * Math.sin(t * 1.3));
        hy = H * (0.5 + 0.3 * Math.sin(t * 0.9 + 1));
      }

      safeContext.clearRect(0, 0, W, H);
      let i, j, a, b, dx, dy, d;

      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        dx = hx - a.x; dy = hy - a.y;
        d = Math.sqrt(dx * dx + dy * dy);
        if (d < RADIUS && d > 1) {
          const f = (1 - d / RADIUS) * 0.035;
          a.vx += (dx / d) * f;
          a.vy += (dy / d) * f;
        }
        const sp = Math.sqrt(a.vx * a.vx + a.vy * a.vy);
        if (sp > 1.4) {
          a.vx *= 1.4 / sp;
          a.vy *= 1.4 / sp;
        }
        a.vx *= 0.995;
        a.vy *= 0.995;
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < -20) a.x = W + 20;
        else if (a.x > W + 20) a.x = -20;
        if (a.y < -20) a.y = H + 20;
        else if (a.y > H + 20) a.y = -20;
      }

      safeContext.lineWidth = 1;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        const ac = palette[a.ci];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          dx = a.x - b.x; dy = a.y - b.y;
          d = Math.sqrt(dx * dx + dy * dy);
          if (d > LINK) continue;
          const mx = (a.x + b.x) / 2 - hx;
          const my = (a.y + b.y) / 2 - hy;
          const m = Math.max(0, 1 - Math.sqrt(mx * mx + my * my) / RADIUS);
          const al = isDark
            ? (1 - d / LINK) * (0.22 + 0.78 * m)
            : (1 - d / LINK) * (0.14 + 0.45 * m);
          safeContext.strokeStyle = `rgba(${Math.round(ac[0] + (targetRgb[0] - ac[0]) * m)},${Math.round(
            ac[1] + (targetRgb[1] - ac[1]) * m
          )},${Math.round(ac[2] + (targetRgb[2] - ac[2]) * m)},${al})`;
          safeContext.beginPath();
          safeContext.moveTo(a.x, a.y);
          safeContext.lineTo(b.x, b.y);
          safeContext.stroke();
        }
      }

      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        const ac = palette[a.ci];
        dx = hx - a.x; dy = hy - a.y;
        d = Math.sqrt(dx * dx + dy * dy);
        const near = d < RADIUS ? 1 - d / RADIUS : 0;
        if (near > 0) {
          safeContext.strokeStyle = isDark
            ? `rgba(255,255,255,${near * 0.9})`
            : `rgba(5,150,105,${near * 0.45})`;
          safeContext.beginPath();
          safeContext.moveTo(a.x, a.y);
          safeContext.lineTo(hx, hy);
          safeContext.stroke();
        }
        safeContext.fillStyle = `rgba(${ac[0]},${ac[1]},${ac[2]},${
          isDark ? 0.5 + 0.5 * near : 0.38 + 0.42 * near
        })`;
        safeContext.beginPath();
        safeContext.arc(a.x, a.y, a.r + near, 0, 6.2832);
        safeContext.fill();
      }

      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", setPointer);
      window.removeEventListener("pointerdown", setPointer);
      window.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("blur", clearPointer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
    />
  );
}
