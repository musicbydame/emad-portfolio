"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interactive 3D cobalt acoustic torus sculpture.
 * Grab and drag to spin in 3D with spring inertia; click to send a harmonic ripple.
 */
export function HeroSculpture({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(wrap);
    const accent = styles.getPropertyValue("--color-accent");
    const paper = styles.getPropertyValue("--color-canvas");
    let w = wrap.clientWidth;
    let h = wrap.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      draw(performance.now());
    };

    const state = {
      rx: 0.56,
      ry: 0.28,
      vx: 0,
      vy: 0.14,
      targetTiltX: 0,
      targetTiltY: 0,
      tiltX: 0,
      tiltY: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
      pulse: 0,
      pulseAge: 10,
    };

    const onPointerDown = (e: PointerEvent) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.pulse = motion.matches ? 0 : 1;
      state.pulseAge = 0;
      setGrabbing(true);
      try {
        wrap.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      state.targetTiltY = nx * 0.28;
      state.targetTiltX = -ny * 0.24;

      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.vy = dx * 0.085;
      state.vx = dy * 0.085;
      state.ry += dx * 0.009;
      state.rx += dy * 0.009;
      if (motion.matches) draw(performance.now());
    };

    const onPointerUp = (e: PointerEvent) => {
      state.dragging = false;
      setGrabbing(false);
      try {
        wrap.releasePointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerLeave = () => {
      state.targetTiltX = 0;
      state.targetTiltY = 0;
    };

    wrap.addEventListener("pointerdown", onPointerDown);
    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerup", onPointerUp);
    wrap.addEventListener("pointercancel", onPointerUp);
    wrap.addEventListener("pointerleave", onPointerLeave);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);

    const RINGS = 144;
    const SEGS = 64;

    let rafId = 0;
    let last = performance.now();
    let t = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!motion.matches) {
        t += dt;
        state.pulseAge += dt;
        state.pulse = Math.exp(-state.pulseAge * 2.2);

        if (!state.dragging) {
          state.ry += state.vy * dt;
          state.rx += state.vx * dt;
          // Damp angular velocity back to gentle ambient spin
          state.vy += (0.14 - state.vy) * (1 - Math.exp(-dt * 2.6));
          state.vx += (0 - state.vx) * (1 - Math.exp(-dt * 3.0));
          // Keep X tilt gently centered around 0.56 rad when idle
          state.rx += (0.56 - state.rx) * (1 - Math.exp(-dt * 0.35));
        }

        const ease = 1 - Math.exp(-dt * 6);
        state.tiltX += (state.targetTiltX - state.tiltX) * ease;
        state.tiltY += (state.targetTiltY - state.tiltY) * ease;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      const majorR = 1.0;
      const minorR = 0.46;
      const fov = 3.2;

      const ax = state.rx + state.tiltX;
      const ay = state.ry + state.tiltY;
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);

      const project = (u: number, v: number) => {
        const wave =
          Math.sin(u * 3 + t * 0.7) * 0.095 +
          Math.sin(u * 6 - state.pulseAge * 9) * 0.14 * state.pulse;
        const r = minorR + wave;
        const x0 = (majorR + r * Math.cos(v)) * Math.cos(u);
        const y0 = r * Math.sin(v) + 0.4 * Math.sin(2 * u);
        const z0 = (majorR + r * Math.cos(v)) * Math.sin(u);

        // Rotate Y then X
        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const persp = fov / (fov + z2 + 1.15);
        return {
          x: (0.96 * x1 + 0.28 * y2) * persp,
          y: (0.96 * y2 - 0.28 * x1) * persp,
          z: z2,
        };
      };

      // Draw longitudinal acoustic rings sorted back-to-front
      const ringList: { zAvg: number; pts: { x: number; y: number; z: number }[] }[] = [];
      for (let i = 0; i < RINGS; i++) {
        const u = (i / RINGS) * Math.PI * 2;
        const pts: { x: number; y: number; z: number }[] = [];
        let zSum = 0;
        for (let j = 0; j <= SEGS; j++) {
          const v = (j / SEGS) * Math.PI * 2;
          const p = project(u, v);
          left = Math.min(left, p.x);
          right = Math.max(right, p.x);
          top = Math.min(top, p.y);
          bottom = Math.max(bottom, p.y);
          pts.push(p);
          zSum += p.z;
        }
        ringList.push({ zAvg: zSum / (SEGS + 1), pts });
      }
      ringList.sort((a, b) => b.zAvg - a.zAvg);

      // Fit the projected outline after each rotation, including the ripple.
      const scale = 0.96 * Math.min(w / (right - left), h / (bottom - top));
      ctx.translate(w / 2, h / 2);
      ctx.scale(scale, scale);
      ctx.translate(-(left + right) / 2, -(top + bottom) / 2);
      ctx.strokeStyle = accent;
      ctx.fillStyle = paper;
      for (const ring of ringList) {
        ctx.beginPath();
        for (const point of ring.pts) ctx.lineTo(point.x, point.y);
        ctx.closePath();
        ctx.globalAlpha = 0.18;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.lineWidth = Math.max(0.85 / scale, 0.009) * (1 - ring.zAvg * 0.32);
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (inView && !document.hidden) draw(now);
      else last = now;
      if (!motion.matches) rafId = window.requestAnimationFrame(tick);
    };
    const updateMotion = () => {
      window.cancelAnimationFrame(rafId);
      tick(performance.now());
    };
    resize();
    updateMotion();
    motion.addEventListener("change", updateMotion);

    return () => {
      window.cancelAnimationFrame(rafId);
      motion.removeEventListener("change", updateMotion);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointerdown", onPointerDown);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerup", onPointerUp);
      wrap.removeEventListener("pointercancel", onPointerUp);
      wrap.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`select-none touch-pan-y ${grabbing ? "cursor-grabbing" : "cursor-grab"} ${className ?? ""}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
