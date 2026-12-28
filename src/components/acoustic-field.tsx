"use client";

import { useEffect, useRef, useState } from "react";

type WaveLine = {
  freq: number;
  amp: number;
  speed: number;
  phase: number;
  yOffset: number;
  width: number;
  color: string;
  filled?: boolean;
};

const LIGHT_LINES: WaveLine[] = [
  { freq: 1.25, amp: 34, speed: 0.36, phase: 0.2, yOffset: -36, width: 1.1, color: "rgba(14, 19, 31, 0.08)" },
  { freq: 1.9, amp: 28, speed: -0.32, phase: 1.1, yOffset: -18, width: 1.35, color: "rgba(29, 94, 255, 0.26)" },
  { freq: 1.65, amp: 46, speed: 0.52, phase: 2.0, yOffset: 0, width: 2.35, color: "rgba(29, 94, 255, 0.92)", filled: true },
  { freq: 2.45, amp: 34, speed: 0.44, phase: 2.9, yOffset: 10, width: 1.6, color: "rgba(37, 99, 235, 0.56)" },
  { freq: 3.15, amp: 22, speed: -0.46, phase: 4.1, yOffset: 24, width: 1.2, color: "rgba(59, 130, 246, 0.34)" },
  { freq: 1.05, amp: 26, speed: 0.24, phase: 5.0, yOffset: 38, width: 1.0, color: "rgba(14, 19, 31, 0.07)" },
];

const DARK_LINES: WaveLine[] = [
  { freq: 1.35, amp: 26, speed: 0.32, phase: 0.4, yOffset: -24, width: 1.0, color: "rgba(147, 197, 253, 0.2)" },
  { freq: 2.05, amp: 22, speed: -0.28, phase: 1.3, yOffset: -10, width: 1.25, color: "rgba(96, 165, 250, 0.42)" },
  { freq: 1.75, amp: 36, speed: 0.46, phase: 2.2, yOffset: 0, width: 2.0, color: "rgba(219, 234, 254, 0.85)", filled: true },
  { freq: 2.6, amp: 24, speed: 0.4, phase: 3.1, yOffset: 10, width: 1.35, color: "rgba(59, 130, 246, 0.62)" },
  { freq: 3.25, amp: 16, speed: -0.42, phase: 4.2, yOffset: 20, width: 1.0, color: "rgba(147, 197, 253, 0.28)" },
];

type Impulse = {
  x: number;
  strength: number;
  age: number;
  dir: number;
};

/**
 * Interactive acoustic resonance field: harmonic frequency curves that breathe
 * smoothly and respond to pointer movement, clicks, and drags with damped waves.
 */
export function AcousticField({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const LINES = tone === "dark" ? DARK_LINES : LIGHT_LINES;
    const isDark = tone === "dark";
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const pointer = {
      x: width * 0.62,
      y: height * 0.52,
      tx: width * 0.62,
      ty: height * 0.52,
      active: 0,
      targetActive: 0,
      down: false,
      lastX: 0,
      lastY: 0,
    };

    const impulses: Impulse[] = [];

    const addImpulse = (nx: number, strength: number, dir: number) => {
      impulses.push({ x: nx, strength: Math.min(62, strength), age: 0, dir });
      if (impulses.length > 10) impulses.shift();
    };

    const toLocal = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onPointerMove = (e: PointerEvent) => {
      const pt = toLocal(e);
      pointer.tx = pt.x;
      pointer.ty = pt.y;
      pointer.targetActive = 1;
      if (pointer.down) {
        const dy = pt.y - pointer.lastY;
        const speed = Math.hypot(pt.x - pointer.lastX, dy);
        if (speed > 7) {
          addImpulse(
            pt.x / Math.max(1, width),
            Math.min(48, 16 + speed * 0.55),
            dy >= 0 ? 1 : -1,
          );
          pointer.lastX = pt.x;
          pointer.lastY = pt.y;
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const pt = toLocal(e);
      pointer.down = true;
      pointer.tx = pt.x;
      pointer.ty = pt.y;
      pointer.lastX = pt.x;
      pointer.lastY = pt.y;
      pointer.targetActive = 1;
      setGrabbing(true);
      addImpulse(pt.x / Math.max(1, width), 44, pt.y < height * 0.5 ? -1 : 1);
    };

    const onPointerUp = () => {
      pointer.down = false;
      setGrabbing(false);
    };

    const onPointerLeave = () => {
      pointer.down = false;
      pointer.targetActive = 0;
      setGrabbing(false);
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reduceMotion) {
        elapsed += dt;
      }

      const ease = 1 - Math.exp(-dt * 9);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      pointer.active += (pointer.targetActive - pointer.active) * (1 - Math.exp(-dt * 5));

      for (let i = impulses.length - 1; i >= 0; i--) {
        impulses[i].age += dt;
        if (impulses[i].age > 2.5) impulses.splice(i, 1);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const centerY = height * 0.52;
      const steps = Math.max(80, Math.min(160, Math.round(width / 9)));
      const pNormX = pointer.x / Math.max(1, width);
      const pPullY = (pointer.y - centerY) * 0.34;

      // Subtle architectural axis & harmonic tick marks
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.strokeStyle = isDark ? "rgba(191, 219, 254, 0.14)" : "rgba(14, 19, 31, 0.065)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const tickCount = 24;
      ctx.beginPath();
      for (let t = 1; t < tickCount; t++) {
        const tx = (t / tickCount) * width;
        const h = t % 4 === 0 ? 7 : 3.5;
        ctx.moveTo(tx, centerY - h);
        ctx.lineTo(tx, centerY + h);
      }
      ctx.strokeStyle = isDark ? "rgba(147, 197, 253, 0.22)" : "rgba(29, 94, 255, 0.14)";
      ctx.lineWidth = 1;
      ctx.stroke();

      let primaryFocusY = centerY;

      for (let li = 0; li < LINES.length; li++) {
        const line = LINES[li];
        ctx.beginPath();

        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * width;
          const env = Math.sin(u * Math.PI);
          const envSmooth = env * env;

          const baseWave =
            Math.sin(u * Math.PI * 2 * line.freq + elapsed * line.speed + line.phase) *
              line.amp +
            Math.sin(u * Math.PI * 4.1 + elapsed * (line.speed * 0.6) - line.phase) *
              (line.amp * 0.32);

          const dist = u - pNormX;
          const gauss = Math.exp(-(dist * dist) / 0.02);
          const hoverPull =
            gauss *
            pointer.active *
            (pPullY * (0.55 + li * 0.08) +
              Math.sin(dist * 24 - elapsed * 5 + li) * 10);

          let impulseSum = 0;
          for (let k = 0; k < impulses.length; k++) {
            const imp = impulses[k];
            const speed = 0.44 + li * 0.05;
            const radius = imp.age * speed;
            const dLeft = u - (imp.x - radius);
            const dRight = u - (imp.x + radius);
            const decay = Math.exp(-imp.age * 2.0);
            const waveL = Math.exp(-(dLeft * dLeft) / 0.0045) * Math.cos(dLeft * 34);
            const waveR = Math.exp(-(dRight * dRight) / 0.0045) * Math.cos(dRight * 34);
            impulseSum +=
              (waveL + waveR) * imp.strength * decay * imp.dir * (0.68 + (li % 3) * 0.2);
          }

          const y = centerY + line.yOffset * env + (baseWave + hoverPull + impulseSum) * envSmooth;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);

          if (line.filled && Math.abs(u - pNormX) < 1 / steps) {
            primaryFocusY = y;
          }
        }

        if (line.filled) {
          ctx.strokeStyle = line.color;
          ctx.lineWidth = line.width;
          ctx.stroke();

          ctx.lineTo(width, centerY);
          ctx.lineTo(0, centerY);
          ctx.closePath();
          const grad = ctx.createLinearGradient(0, centerY - 84, 0, centerY + 84);
          if (isDark) {
            grad.addColorStop(0, "rgba(96, 165, 250, 0.18)");
            grad.addColorStop(0.5, "rgba(59, 130, 246, 0.04)");
            grad.addColorStop(1, "rgba(37, 99, 235, 0.12)");
          } else {
            grad.addColorStop(0, "rgba(29, 94, 255, 0.14)");
            grad.addColorStop(0.5, "rgba(29, 94, 255, 0.03)");
            grad.addColorStop(1, "rgba(29, 94, 255, 0.10)");
          }
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          ctx.strokeStyle = line.color;
          ctx.lineWidth = line.width;
          ctx.stroke();
        }
      }

      if (pointer.active > 0.04) {
        const alpha = pointer.active;
        ctx.beginPath();
        ctx.moveTo(pointer.x, centerY - 68);
        ctx.lineTo(pointer.x, centerY + 68);
        ctx.strokeStyle = `rgba(29, 94, 255, ${0.2 * alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pointer.x, primaryFocusY, 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
        ctx.lineWidth = 2.25;
        ctx.strokeStyle = `rgba(29, 94, 255, ${alpha})`;
        ctx.stroke();
      }
    };

    if (reduceMotion) {
      drawFrame(performance.now());
    } else {
      const tick = (now: number) => {
        if (inView && !document.hidden) {
          drawFrame(now);
        } else {
          lastTime = now;
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [tone]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative h-[clamp(11rem,23vw,16.5rem)] w-full select-none touch-none ${
        grabbing ? "cursor-grabbing" : "cursor-grab"
      } ${className ?? ""}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
