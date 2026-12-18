/**
 * Static SVG orbit illustration used while the 3D scene loads, when WebGL is
 * unavailable, and for visitors who prefer reduced motion.
 */
export function HeroFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 520 520"
        className="h-full w-full max-h-full max-w-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="hero-sphere" cx="34%" cy="28%" r="78%">
            <stop offset="0%" stopColor="#f6e4c2" />
            <stop offset="28%" stopColor="#d4ad6c" />
            <stop offset="62%" stopColor="#a5773b" />
            <stop offset="100%" stopColor="#3c2c17" />
          </radialGradient>
          <radialGradient id="hero-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c9a05a" stopOpacity="0.3" />
            <stop offset="65%" stopColor="#c9a05a" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#c9a05a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="260" cy="260" r="236" fill="url(#hero-halo)" />

        {/* Outer dashed orbit */}
        <circle
          cx="260"
          cy="260"
          r="196"
          fill="none"
          stroke="#775722"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="2 7"
        />

        {/* Back ring */}
        <g transform="rotate(32 260 260)">
          <path
            d="M70 260 A190 48 0 0 1 450 260"
            fill="none"
            stroke="#775722"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </g>

        {/* Brass sphere */}
        <circle cx="260" cy="260" r="128" fill="url(#hero-sphere)" />
        <ellipse
          cx="222"
          cy="206"
          rx="44"
          ry="26"
          fill="#fff3dc"
          fillOpacity="0.28"
          transform="rotate(-32 222 206)"
        />

        {/* Wireframe latitude / longitude hints */}
        <g fill="none" stroke="#775722" strokeOpacity="0.32" strokeWidth="1">
          <ellipse cx="260" cy="260" rx="128" ry="44" />
          <ellipse cx="260" cy="260" rx="128" ry="88" />
          <ellipse cx="260" cy="260" rx="52" ry="128" />
          <ellipse cx="260" cy="260" rx="102" ry="128" />
        </g>

        {/* Front ring */}
        <g transform="rotate(-24 260 260)">
          <ellipse
            cx="260"
            cy="260"
            rx="236"
            ry="68"
            fill="none"
            stroke="#c9a05a"
            strokeWidth="2.2"
          />
          <ellipse
            cx="260"
            cy="260"
            rx="236"
            ry="68"
            fill="none"
            stroke="#f6e4c2"
            strokeOpacity="0.5"
            strokeWidth="0.8"
            strokeDasharray="1 9"
          />
          <circle cx="452" cy="309" r="9" fill="#e7cfa2" />
          <circle cx="452" cy="309" r="17" fill="#c9a05a" fillOpacity="0.22" />
          <circle cx="81" cy="205" r="5.5" fill="#c9a05a" />
        </g>
      </svg>
    </div>
  );
}

export default HeroFallback;
