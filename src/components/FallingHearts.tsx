import type { CSSProperties } from "react";

type Particle = {
  kind: "heart" | "sparkle";
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  spin: number;
  opacity: number;
};

// Deterministic pseudo-random values so the particles stay put between renders.
function mulberry32(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = mulberry32(20270122);

const PARTICLES: Particle[] = Array.from({ length: 30 }, (_, index) => {
  const kind = index % 7 < 3 ? "heart" : "sparkle";
  const duration = 10 + random() * 12;
  return {
    kind,
    left: 1 + random() * 98,
    size: kind === "heart" ? 7 + random() * 6 : 5 + random() * 6,
    duration,
    delay: -random() * duration,
    drift: (random() - 0.5) * 90,
    spin: (random() - 0.5) * 300,
    opacity: 0.35 + random() * 0.35,
  };
});

function HeartGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 21.35 10.55 20C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SparkleGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z" fill="currentColor" />
    </svg>
  );
}

export default function FallingHearts() {
  return (
    <div className="falling-particles" aria-hidden="true">
      {PARTICLES.map((particle, index) => {
        const style = {
          left: `${particle.left}%`,
          opacity: particle.opacity,
          "--size": `${particle.size}px`,
          "--duration": `${particle.duration}s`,
          "--delay": `${particle.delay}s`,
          "--drift": `${particle.drift}px`,
          "--spin": `${particle.spin}deg`,
        } as CSSProperties;
        return (
          <span key={index} className={`falling-particle is-${particle.kind}`} style={style}>
            {particle.kind === "heart" ? <HeartGlyph /> : <SparkleGlyph />}
          </span>
        );
      })}
    </div>
  );
}
