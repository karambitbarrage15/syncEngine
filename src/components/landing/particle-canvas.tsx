"use client";

import { useEffect, useRef } from "react";

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let animationFrameId = 0;
    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);

    const embers = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.2 + 0.06),
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const drawAurora = (t: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "screen";

      const ribbons = [
        {
          cx: 0.25,
          cy: 0.28,
          rx: 0.55,
          ry: 0.24,
          angle: -0.35,
          color: "rgba(224, 93, 56, 0.34)",
          speed: 0.32,
          phase: 0,
        },
        {
          cx: 0.72,
          cy: 0.22,
          rx: 0.5,
          ry: 0.22,
          angle: -0.25,
          color: "rgba(255, 138, 76, 0.24)",
          speed: 0.24,
          phase: 1.7,
        },
        {
          cx: 0.5,
          cy: 0.42,
          rx: 0.65,
          ry: 0.28,
          angle: -0.42,
          color: "rgba(184, 58, 24, 0.28)",
          speed: 0.19,
          phase: 3.1,
        },
      ];

      for (const ribbon of ribbons) {
        const dx = Math.sin(t * ribbon.speed + ribbon.phase) * width * 0.06;
        const dy =
          Math.cos(t * ribbon.speed * 0.8 + ribbon.phase) * height * 0.05;
        const x = width * ribbon.cx + dx;
        const y = height * ribbon.cy + dy;
        const radius = Math.max(width * ribbon.rx, height * ribbon.ry);

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ribbon.angle + Math.sin(t * 0.15 + ribbon.phase) * 0.05);
        ctx.scale(1, 0.45);

        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
        grad.addColorStop(0, ribbon.color);
        grad.addColorStop(0.55, "rgba(224, 93, 56, 0.08)");
        grad.addColorStop(1, "rgba(10, 10, 10, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.globalCompositeOperation = "lighter";
      for (const p of embers) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 186, 146, ${p.alpha})`;
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const render = (now: number) => {
      drawAurora(now / 1000);
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
