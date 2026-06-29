"use client";

import { useEffect, useRef } from "react";

export default function Starfield({ dim = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let band = [];
    let shooters = [];
    let frame = 0;
    let rafId;

    const COLORS = ["#fff2da", "#ffe0b8", "#f3c583", "#e3a3a6", "#d8c4ff"];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    }

    function init() {
      const W = canvas.width, H = canvas.height;
      const n = Math.floor((W * H) / 2600);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.3 + 0.15,
        base: Math.random() * 0.6 + 0.12,
        speed: Math.random() * 0.018 + 0.004,
        phase: Math.random() * Math.PI * 2,
        hue: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
      band = Array.from({ length: Math.floor(n * 0.5) }, () => {
        const t = Math.random();
        const cx = W * (0.15 + t * 0.8);
        const cy = H * (0.85 - t * 0.7) + (Math.random() - 0.5) * H * 0.18;
        return {
          x: cx, y: cy,
          r: Math.random() * 0.8 + 0.1,
          base: Math.random() * 0.32 + 0.05,
          speed: Math.random() * 0.02 + 0.004,
          phase: Math.random() * Math.PI * 2,
          hue: COLORS[Math.floor(Math.random() * COLORS.length)],
        };
      });
    }

    function spawnShooter() {
      shooters.push({
        x: Math.random() * canvas.width * 0.75,
        y: Math.random() * canvas.height * 0.4,
        vx: -(Math.random() * 5 + 4),
        vy: Math.random() * 3.5 + 1.8,
        len: Math.random() * 150 + 80,
        life: 1,
      });
    }

    function drawStar(s) {
      s.phase += s.speed;
      ctx.globalAlpha = s.base * (0.5 + 0.5 * Math.sin(s.phase)) * (dim ? 0.55 : 1);
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    function draw() {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const g = ctx.createRadialGradient(W * 0.5, H * 0.62, 0, W * 0.5, H * 0.62, Math.max(W, H) * 0.85);
      g.addColorStop(0, "#140d20");
      g.addColorStop(0.45, "#0d0a1b");
      g.addColorStop(1, "#07050e");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      frame++;
      band.forEach(drawStar);
      stars.forEach(drawStar);
      ctx.globalAlpha = 1;

      if (!reduce && frame % 330 === 0 && Math.random() < 0.7) spawnShooter();
      shooters = shooters.filter((s) => s.life > 0);
      shooters.forEach((s) => {
        const mag = Math.hypot(s.vx, s.vy);
        const tx = s.x - (s.vx / mag) * s.len;
        const ty = s.y - (s.vy / mag) * s.len;
        const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
        grad.addColorStop(0, `rgba(255,240,210,${s.life * 0.9})`);
        grad.addColorStop(1, "rgba(255,240,210,0)");
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        s.x += s.vx; s.y += s.vy;
        s.life -= 0.02;
      });

      rafId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [dim]);

  return <canvas ref={canvasRef} className="starfield" />;
}
