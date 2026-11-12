import React, { useState } from 'react';

interface PatilGymLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

/**
 * Official Patil's Fitness Gym Dharwad emblem using the uploaded logo asset
 * (/assets/aistudio/WhatsApp_Image_2026-10-31_at_4.36.29_PM_8300df42.jpeg, 1254×1254)
 * with calibrated positioning to frame the circular metallic gold PATIL'S P-dumbbell crest
 * edge-to-edge inside the badge, plus a matching vector fallback.
 */
export const PatilGymLogo: React.FC<PatilGymLogoProps> = ({ 
  className = "w-10 h-10", 
  size = 48,
}) => {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`relative rounded-full overflow-hidden shrink-0 border border-amber-500/60 bg-black shadow-[0_2px_12px_rgba(0,0,0,0.75)] inline-flex items-center justify-center select-none ${className}`}
        aria-label="Patil's Fitness Gym Dharwad Official Logo"
      >
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-10-31_at_4.36.29_PM_8300df42.jpeg"
          alt="Patil's Fitness Gym Dharwad Official Logo"
          decoding="async"
          onError={() => setImgError(true)}
          style={{
            position: 'absolute',
            left: '-7.51%',
            top: '-5.47%',
            width: '116.33%',
            height: '116.33%',
            maxWidth: 'none',
          }}
          className="pointer-events-none"
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      aria-label="Patil's Fitness Gym Dharwad Official Logo"
    >
      <defs>
        <linearGradient id="patilGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8C651A" />
          <stop offset="30%" stopColor="#E6C37A" />
          <stop offset="50%" stopColor="#FFF2B2" />
          <stop offset="75%" stopColor="#C4933F" />
          <stop offset="100%" stopColor="#6E4810" />
        </linearGradient>
      </defs>

      {/* Deep Black Badge Base & Thin Gold Outer Ring */}
      <circle cx="100" cy="100" r="98" fill="#050505" />
      <circle cx="100" cy="100" r="92" fill="none" stroke="url(#patilGold)" strokeWidth="2.5" />

      {/* Stylized Metallic Gold 'P' Monogram + Dumbbell */}
      <path
        d="M 78,42 L 118,42 C 136,42 146,52 146,66 C 146,80 136,90 118,90 L 96,90 L 96,118 L 82,130 L 82,90 Z"
        fill="url(#patilGold)"
      />
      {/* Dumbbell Bar & Plates */}
      <rect x="74" y="74" width="38" height="6" rx="2" fill="url(#patilGold)" />
      <rect x="65" y="62" width="6" height="30" rx="1.5" fill="url(#patilGold)" />
      <rect x="57" y="66" width="5" height="22" rx="1.5" fill="url(#patilGold)" />
      <rect x="115" y="62" width="6" height="30" rx="1.5" fill="url(#patilGold)" />
      <rect x="124" y="66" width="5" height="22" rx="1.5" fill="url(#patilGold)" />

      {/* PATIL'S Wordmark */}
      <text
        x="100"
        y="152"
        fill="url(#patilGold)"
        fontSize="24"
        fontWeight="900"
        fontFamily="sans-serif"
        textAnchor="middle"
        letterSpacing="3"
      >
        PATIL&apos;S
      </text>

      {/* — FITNESS GYM — Subtitle */}
      <line x1="42" y1="166" x2="62" y2="166" stroke="url(#patilGold)" strokeWidth="1.5" />
      <text
        x="100"
        y="170"
        fill="url(#patilGold)"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="sans-serif"
        textAnchor="middle"
        letterSpacing="3"
      >
        FITNESS GYM
      </text>
      <line x1="138" y1="166" x2="158" y2="166" stroke="url(#patilGold)" strokeWidth="1.5" />
    </svg>
  );
};

