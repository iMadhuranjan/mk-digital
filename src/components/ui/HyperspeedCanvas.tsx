"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number;
}

export default function HyperspeedCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const STAR_COUNT = 550;
    const SPEED = 18;
    const stars: Star[] = [];
    let rafId: number;
    let w = 0, h = 0;

    function resize() {
      w = canvas!.width  = canvas!.offsetWidth;
      h = canvas!.height = canvas!.offsetHeight;
    }

    function initStar(s: Star) {
      s.x  = (Math.random() - 0.5) * w * 2;
      s.y  = (Math.random() - 0.5) * h * 2;
      s.z  = Math.random() * w;
      s.pz = s.z;
    }

    resize();
    for (let i = 0; i < STAR_COUNT; i++) {
      const s: Star = { x: 0, y: 0, z: 0, pz: 0 };
      initStar(s);
      stars.push(s);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function draw() {
      ctx!.fillStyle = "rgba(8, 6, 4, 0.22)";
      ctx!.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;

      for (const s of stars) {
        s.pz = s.z;
        s.z  -= SPEED;

        if (s.z <= 0) { initStar(s); continue; }

        const sx  = (s.x  / s.z)  * w + cx;
        const sy  = (s.y  / s.z)  * h + cy;
        const spx = (s.x  / s.pz) * w + cx;
        const spy = (s.y  / s.pz) * h + cy;

        // Skip stars outside the canvas
        if (sx < 0 || sx > w || sy < 0 || sy > h) { initStar(s); continue; }

        // Brightness increases as star comes closer
        const size    = Math.max(0.4, (1 - s.z / w) * 2.5);
        const alpha   = Math.min(1, (1 - s.z / w) * 1.4);

        // Orange → amber → white gradient based on proximity
        const near = 1 - s.z / w;          // 0 far, 1 close
        const r = Math.round(249);
        const g = Math.round(115 + near * 140);
        const b = Math.round(22  + near * 233);

        ctx!.beginPath();
        ctx!.moveTo(spx, spy);
        ctx!.lineTo(sx, sy);
        ctx!.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx!.lineWidth   = size;
        ctx!.stroke();
      }

      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
}
