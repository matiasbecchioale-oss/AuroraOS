import React from 'react';

interface AuroraLogoProps {
  mode?: 'hero-banner' | 'transparent' | 'icon' | 'badge';
  className?: string;
  subtitle?: boolean;
}

export const AuroraLogo: React.FC<AuroraLogoProps> = ({
  mode = 'transparent',
  className = '',
  subtitle = true,
}) => {
  if (mode === 'icon') {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(34,211,238,0.3)] text-sm select-none font-mono">
          A
        </div>
      </div>
    );
  }

  if (mode === 'hero-banner') {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090b] shadow-2xl ${className}`}>
        {/* Sleek radial gradient backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#1e1b4b_0%,transparent_60%)] opacity-60 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-96 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a15_1px,transparent_1px),linear-gradient(to_bottom,#27272a15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center justify-center p-6 md:p-10 text-center select-none">
          {/* Vector Artwork matching AuroraOS image */}
          <div className="w-full max-w-lg h-44 sm:h-56 relative flex items-center justify-center my-2">
            <svg
              viewBox="0 0 600 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
            >
              <defs>
                <linearGradient id="auroraSkyGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
                  <stop offset="25%" stopColor="#2dd4bf" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#34d399" stopOpacity="0.95" />
                  <stop offset="75%" stopColor="#818cf8" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#c084fc" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="auroraGlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
                  <stop offset="30%" stopColor="#10b981" stopOpacity="0.8" />
                  <stop offset="70%" stopColor="#6366f1" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="mountainLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#27272a" />
                  <stop offset="100%" stopColor="#09090b" />
                </linearGradient>
                <linearGradient id="mountainRight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3f3f46" />
                  <stop offset="100%" stopColor="#18181b" />
                </linearGradient>
                <filter id="auroraBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Distant Mountains Left */}
              <polygon points="40,210 130,130 220,210" fill="#18181b" />
              <polygon points="130,130 175,170 220,210" fill="#27272a" opacity="0.6" />

              {/* Distant Mountains Right */}
              <polygon points="380,210 470,125 560,210" fill="#18181b" />
              <polygon points="470,125 515,168 560,210" fill="#27272a" opacity="0.7" />

              {/* Foreground Mountain Center-Left */}
              <polygon points="120,210 230,120 340,210" fill="url(#mountainLeft)" />
              <polygon points="230,120 285,165 340,210" fill="#27272a" opacity="0.5" />

              {/* Foreground Mountain Center-Right */}
              <polygon points="260,210 370,115 480,210" fill="url(#mountainRight)" />
              <polygon points="370,115 425,162 480,210" fill="#09090b" />

              {/* Ambient Aurora Cloud Glow Behind A */}
              <ellipse cx="300" cy="110" rx="140" ry="45" fill="url(#auroraGlowGrad)" opacity="0.45" filter="url(#auroraBlur)" />

              {/* Futuristic Stylized Letter 'A' */}
              <g id="aurora-letter-A">
                <path
                  d="M 300 45 L 235 200 L 255 200 L 300 95 L 345 200 L 365 200 Z"
                  fill="#ffffff"
                  filter="drop-shadow(0 0 10px rgba(255,255,255,0.7))"
                />
                <path
                  d="M 300 45 L 235 200"
                  stroke="#e4e4e7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M 300 45 L 365 200"
                  stroke="#e4e4e7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* Aurora Radiant Arc */}
              <path
                d="M 170 190 C 210 95, 390 85, 430 175"
                stroke="url(#auroraSkyGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                opacity="0.9"
                filter="url(#auroraBlur)"
              />
              <path
                d="M 170 190 C 210 95, 390 85, 430 175"
                stroke="#e0f2fe"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.9"
              />
            </svg>
          </div>

          {/* Typography Header */}
          <div className="mt-1 space-y-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.25em] text-white font-sans uppercase">
              AURORA
            </h1>
            <div className="flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
              <p className="text-lg sm:text-xl font-bold tracking-[0.3em] text-cyan-400 font-mono">
                OS
              </p>
              <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            </div>
            {subtitle && (
              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-zinc-500 font-mono uppercase pt-1">
                INDEPENDENT KERNEL
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Transparent Mode (For headers, navbar, cards - Sleek interface styling)
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(34,211,238,0.3)] text-sm font-mono flex-shrink-0">
        A
      </div>

      <div className="flex flex-col text-left">
        <h1 className="text-xl font-semibold tracking-tight text-white uppercase leading-tight font-sans">
          Aurora<span className="text-cyan-400">OS</span>
        </h1>
        {subtitle && (
          <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-zinc-500 -mt-0.5">
            INDEPENDENT KERNEL
          </span>
        )}
      </div>
    </div>
  );
};
