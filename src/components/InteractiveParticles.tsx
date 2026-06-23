"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

type PointerState = {
  x: number;
  y: number;
  active: boolean;
};

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  depth: number;
  delay: number;
  color: string;
};

function seededParticle(index: number): Particle {
  const wave = Math.sin(index * 12.9898) * 43758.5453;
  const seed = wave - Math.floor(wave);
  const waveTwo = Math.sin((index + 7) * 78.233) * 19341.12;
  const seedTwo = waveTwo - Math.floor(waveTwo);

  return {
    id: index,
    x: 3 + ((seed * 97) % 94),
    y: 6 + ((seedTwo * 89) % 82),
    size: 2 + ((index * 5) % 4),
    opacity: 0.18 + ((index % 5) * 0.035),
    depth: 8 + ((index * 3) % 22),
    delay: (index % 9) * 0.38,
    color: index % 4 === 0 ? "rgba(0, 200, 83, 0.82)" : index % 3 === 0 ? "rgba(255, 255, 255, 0.58)" : "rgba(148, 163, 184, 0.5)"
  };
}

export default function InteractiveParticles({ pointer }: { pointer: PointerState }) {
  const shouldReduceMotion = useReducedMotion();
  const particles = useMemo(() => Array.from({ length: 42 }, (_, index) => seededParticle(index)), []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-80">
        {particles.map((particle) => {
          const movementEnabled = pointer.active && !shouldReduceMotion;
          const xOffset = movementEnabled ? (pointer.x - 0.5) * particle.depth : 0;
          const yOffset = movementEnabled ? (pointer.y - 0.5) * particle.depth : 0;

          return (
            <motion.span
              key={particle.id}
              className="absolute rounded-full blur-[0.4px]"
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: [particle.opacity * 0.55, particle.opacity, particle.opacity * 0.7],
                      scale: [0.82, 1.18, 0.9]
                    }
              }
              transition={{
                duration: 5.5 + (particle.id % 6),
                repeat: Infinity,
                repeatType: "mirror",
                delay: particle.delay,
                ease: "easeInOut"
              }}
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: particle.size,
                height: particle.size,
                opacity: particle.opacity,
                background: particle.color,
                boxShadow: particle.id % 4 === 0 ? "0 0 18px rgba(0, 200, 83, 0.45)" : "0 0 12px rgba(255, 255, 255, 0.12)",
                transform: `translate3d(${xOffset}px, ${yOffset}px, 0)`,
                transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
