import React, { useMemo } from "react";

// Full-page atmospheric background: stormy sea gradient, moving fog,
// drifting gold embers, and a faint compass-rose glyph.
const OceanBackground = ({ pirateMode }) => {
  const embers = useMemo(() =>
    new Array(28).fill(0).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      dur: 12 + Math.random() * 14,
      size: 1 + Math.random() * 3,
      hue: Math.random() > 0.5 ? "#d4af37" : "#b8202e",
    })), []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Base abyss gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: pirateMode
            ? "radial-gradient(ellipse at 50% -10%, #1a0610 0%, #070309 55%, #05030a 100%)"
            : "radial-gradient(ellipse at 50% -10%, #0a0618 0%, #070412 55%, #05030a 100%)",
        }}
      />

      {/* Crimson flare at the top */}
      <div className="absolute inset-x-0 top-0 h-[60vh] crimson-flare" />

      {/* Deep purple pool */}
      <div
        className="absolute -left-40 top-40 w-[680px] h-[680px] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, #4a1a5c 0%, transparent 60%)", filter: "blur(30px)" }}
      />
      <div
        className="absolute -right-40 top-[120vh] w-[820px] h-[820px] rounded-full opacity-25"
        style={{ background: "radial-gradient(circle, #0a2540 0%, transparent 60%)", filter: "blur(30px)" }}
      />

      {/* Fog */}
      <div className="fog" />

      {/* Compass glyph */}
      <div className="absolute right-[-120px] top-[20vh] w-[520px] h-[520px] opacity-[0.06]">
        <svg viewBox="0 0 400 400" className="w-full h-full compass" fill="none" stroke="#d4af37" strokeWidth="1">
          <circle cx="200" cy="200" r="180" />
          <circle cx="200" cy="200" r="140" />
          <circle cx="200" cy="200" r="90" />
          <path d="M200 20 L210 200 L200 380 L190 200 Z" fill="#d4af37" opacity="0.35" />
          <path d="M20 200 L200 210 L380 200 L200 190 Z" fill="#d4af37" opacity="0.25" />
          <path d="M70 70 L200 195 L330 70 L205 200 Z" fill="#8b0a1a" opacity="0.25" />
          <path d="M70 330 L200 205 L330 330 L205 200 Z" fill="#4a1a5c" opacity="0.25" />
        </svg>
      </div>

      {/* Jolly roger glyph bottom-left */}
      <div className="absolute left-[-60px] bottom-[10vh] w-[320px] h-[320px] opacity-[0.05]">
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="#d4af37">
          <circle cx="100" cy="90" r="45" />
          <circle cx="85" cy="85" r="8" fill="#05030a" />
          <circle cx="115" cy="85" r="8" fill="#05030a" />
          <rect x="78" y="105" width="44" height="8" fill="#05030a" />
          <rect x="30" y="150" width="140" height="6" transform="rotate(-12 100 153)" />
          <rect x="30" y="158" width="140" height="6" transform="rotate(12 100 161)" />
        </svg>
      </div>

      {/* Embers */}
      {embers.map((e) => (
        <span
          key={e.id}
          className="ember"
          style={{
            left: `${e.left}%`,
            bottom: "-10px",
            width: `${e.size}px`,
            height: `${e.size}px`,
            animationDuration: `${e.dur}s`,
            animationDelay: `${e.delay}s`,
            background: `radial-gradient(circle, ${e.hue}, transparent 70%)`,
          }}
        />
      ))}

      {/* Vignette */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75) 100%)" }} />
    </div>
  );
};

export default OceanBackground;
