"use client";

import { useEffect, useRef } from "react";

type Particle = {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  drift: number;
  phase: number;
};

const PARTICLE_COUNT = 90;
const CURSOR_RADIUS = 150;

function seeded(index: number) {
  const value = Math.sin(index * 91.345 + 17.23) * 10000;
  return value - Math.floor(value);
}

function makeParticles(width: number, height: number) {
  return Array.from({ length: PARTICLE_COUNT }, (_, index) => {
    const x = seeded(index) * width;
    const y = seeded(index + 41) * height;

    return {
      baseX: x,
      baseY: y,
      x,
      y,
      vx: 0,
      vy: 0,
      radius: 0.7 + seeded(index + 9) * 1.45,
      opacity: 0.18 + seeded(index + 18) * 0.4,
      drift: 0.15 + seeded(index + 27) * 0.5,
      phase: seeded(index + 36) * Math.PI * 2
    };
  });
}

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvasElement = canvasRef.current;
    if (!canvasElement) return;

    const context = canvasElement.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, active: false };
    let particles: Particle[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let animationId = 0;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvasElement!.width = Math.floor(width * ratio);
      canvasElement!.height = Math.floor(height * ratio);
      canvasElement!.style.width = `${width}px`;
      canvasElement!.style.height = `${height}px`;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = makeParticles(width, height);
    }

    function drawParticle(particle: Particle) {
      const glow = context!.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.radius * 8);
      glow.addColorStop(0, `rgba(99, 212, 113, ${particle.opacity})`);
      glow.addColorStop(0.35, `rgba(0, 200, 83, ${particle.opacity * 0.28})`);
      glow.addColorStop(1, "rgba(0, 200, 83, 0)");

      context!.fillStyle = glow;
      context!.beginPath();
      context!.arc(particle.x, particle.y, particle.radius * 8, 0, Math.PI * 2);
      context!.fill();

      context!.fillStyle = `rgba(141, 255, 170, ${Math.min(0.9, particle.opacity + 0.18)})`;
      context!.beginPath();
      context!.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context!.fill();
    }

    function render() {
      frame += 0.012;
      context!.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (!reducedMotion) {
          const orbitX = Math.cos(frame * particle.drift + particle.phase) * 7;
          const orbitY = Math.sin(frame * particle.drift + particle.phase) * 9;
          let targetX = particle.baseX + orbitX;
          let targetY = particle.baseY + orbitY;

          if (pointer.active) {
            const dx = targetX - pointer.x;
            const dy = targetY - pointer.y;
            const distance = Math.hypot(dx, dy);

            if (distance < CURSOR_RADIUS && distance > 0.1) {
              const force = (1 - distance / CURSOR_RADIUS) * 34;
              targetX += (dx / distance) * force;
              targetY += (dy / distance) * force;
            }
          }

          particle.vx += (targetX - particle.x) * 0.012;
          particle.vy += (targetY - particle.y) * 0.012;
          particle.vx *= 0.9;
          particle.vy *= 0.9;
          particle.x += particle.vx;
          particle.y += particle.vy;
        }

        drawParticle(particle);
      }

      animationId = window.requestAnimationFrame(render);
    }

    function handlePointerMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function handlePointerLeave() {
      pointer.active = false;
    }

    resize();
    render();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-75" />;
}
