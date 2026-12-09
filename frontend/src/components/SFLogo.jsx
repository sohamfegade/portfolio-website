import React, { useId } from 'react';

const SFLogo = ({ className = 'h-7 w-auto' }) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `sf-swoosh-grad-${uid}`;
  const maskId = `sf-cutout-mask-${uid}`;

  const swooshPath = 'M 16 60 C 26 41, 49 26, 90 22 C 54 30, 34 43, 23 60 Z';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 112 68"
      fill="none"
      className={className}
      aria-label="SF Logo"
      role="img"
    >
      <defs>
        <linearGradient id={gradId} x1="16" y1="60" x2="90" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#565094" />
          <stop offset="55%" stopColor="#6962AD" />
          <stop offset="100%" stopColor="#7B74C4" />
        </linearGradient>
        <mask id={maskId}>
          <rect width="112" height="68" fill="white" />
          <path
            d={swooshPath}
            fill="black"
            stroke="black"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        {/* Letter S */}
        <path
          fill="#FFFFFF"
          d="M 53 8 L 26 8 C 14 8, 10 13, 10 22 L 10 25 C 10 33, 15 38, 27 39 L 38 40 C 42.5 40.5, 44 42, 44 45 C 44 48, 42 49, 37 49 L 9 49 L 9 60 L 38 60 C 50 60, 55 55, 55 45 L 55 42 C 55 33, 49.5 28, 38 27 L 27 26 C 22.5 25.5, 21 24, 21 21.5 C 21 19, 23 18, 27 18 L 53 18 Z"
        />
        {/* Letter F */}
        <path
          fill="#FFFFFF"
          d="M 59 8 L 103 8 L 97 18 L 70 18 L 70 28 L 94 28 L 88 38 L 70 38 L 70 60 L 59 60 Z"
        />
      </g>

      {/* Dynamic Indigo Swoosh */}
      <path fill={`url(#${gradId})`} d={swooshPath} />
    </svg>
  );
};

export default SFLogo;
