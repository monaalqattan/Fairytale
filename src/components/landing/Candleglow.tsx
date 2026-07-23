import { useEffect, useState } from "react";

export default function CandleGlow() {
  const [flicker, setFlicker] = useState(1);

  useEffect(() => {
    const id = setInterval(() => setFlicker(0.85 + Math.random() * 0.3), 220);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex justify-center items-end h-80">
      <div
        className="absolute w-[260px] h-[260px] rounded-full transition-opacity duration-200"
        style={{
          background: "radial-gradient(circle, rgba(237,148,102,0.4) 0%, rgba(237,148,102,0) 70%)",
          opacity: flicker,
        }}
      />
      <svg width="140" height="220" viewBox="0 0 140 220" className="relative">
        <rect x="30" y="60" width="80" height="150" rx="6" className="fill-cream" opacity="0.95" />
        <rect x="30" y="60" width="80" height="150" rx="6" fill="none" className="stroke-sage" strokeWidth="1" />
        <line x1="70" y1="60" x2="70" y2="40" className="stroke-ink" strokeWidth="2" />
        <ellipse
          cx="70"
          cy="26"
          rx={10 * flicker}
          ry={20 * flicker}
          className="fill-ember transition-all duration-200"
        />
        <ellipse cx="70" cy="30" rx={5 * flicker} ry={10 * flicker} fill="#FFDCA8" className="transition-all duration-200" />
      </svg>
    </div>
  );
}