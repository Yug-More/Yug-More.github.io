"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  anchor: boolean;
};

type PulseRing = {
  x: number;
  y: number;
  r: number;
  alpha: number;
};

export function HeroNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "reduced";

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let nodes: NodePoint[] = [];
    const pulses: PulseRing[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initNodes = () => {
      const count = Math.min(48, Math.max(22, Math.floor((width * height) / 14500)));
      const seeded: NodePoint[] = [];
      for (let i = 0; i < count; i++) {
        // Weight slightly more nodes toward the right side where hero text does not sit
        const biasX = i % 3 === 0 ? Math.random() * width : width * (0.32 + Math.random() * 0.68);
        seeded.push({
          x: Math.min(width - 16, Math.max(16, biasX)),
          y: 18 + Math.random() * Math.max(40, height - 36),
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: i % 5 === 0 ? 3.2 : 1.9,
          anchor: i % 6 === 0,
        });
      }
      nodes = seeded;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(260, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const nodeColor = theme === "dark" ? "128, 224, 219" : "104, 201, 196";
      const lineColor = theme === "dark" ? "148, 204, 224" : "154, 212, 226";
      const maxDist = Math.min(165, Math.max(110, width * 0.14));

      if (animate) {
        for (const n of nodes) {
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 8 && dist < 170) {
              n.vx += (dx / dist) * 0.008;
              n.vy += (dy / dist) * 0.008;
            }
          }

          n.vx *= 0.992;
          n.vy *= 0.992;

          // Keep gentle drift
          const speed = Math.hypot(n.vx, n.vy);
          if (speed > 0.65) {
            n.vx = (n.vx / speed) * 0.65;
            n.vy = (n.vy / speed) * 0.65;
          }

          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 12 || n.x > width - 12) n.vx *= -1;
          if (n.y < 12 || n.y > height - 12) n.vy *= -1;
          n.x = Math.min(width - 12, Math.max(12, n.x));
          n.y = Math.min(height - 12, Math.max(12, n.y));
        }
      }

      // Edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.28;
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dp < 160) {
            const alpha = (1 - dp / 160) * 0.45;
            ctx.strokeStyle = `rgba(${nodeColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Click pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        ctx.strokeStyle = `rgba(${nodeColor}, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
        p.r += 2.6;
        p.alpha *= 0.94;
        if (p.alpha < 0.03) pulses.splice(i, 1);
      }

      // Nodes
      for (const n of nodes) {
        if (n.anchor) {
          ctx.fillStyle = `rgba(${nodeColor}, 0.16)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${nodeColor}, ${n.anchor ? "0.9" : "0.62"})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden || prefersReduced()) {
        rafId = 0;
        return;
      }
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced()) {
        drawFrame(false);
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    startLoop();

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced()) drawFrame(false);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const parent = canvas.parentElement;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onClick = (e: MouseEvent) => {
      if (prefersReduced()) return;
      const rect = canvas.getBoundingClientRect();
      pulses.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 8,
        alpha: 0.65,
      });
    };

    parent?.addEventListener("pointermove", onMove);
    parent?.addEventListener("pointerleave", onLeave);
    parent?.addEventListener("click", onClick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerleave", onLeave);
      parent?.removeEventListener("click", onClick);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
