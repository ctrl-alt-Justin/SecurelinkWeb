import React from 'react';

export const HardwareFallback2D: React.FC = () => {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 240 340"
        className="h-72 w-auto opacity-85 sm:h-96"
        role="img"
        aria-label="SecureLink Smart Badge Silhouette"
      >
        <rect
          x="45"
          y="25"
          width="150"
          height="265"
          rx="26"
          fill="#15171B"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.2"
        />
        <rect x="96" y="40" width="48" height="8" rx="4" fill="#08090A" />
        <circle
          cx="120"
          cy="98"
          r="24"
          fill="#0B0C0E"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.2"
        />
        <circle cx="120" cy="98" r="12" fill="#050608" />
        <rect x="82" y="148" width="76" height="32" rx="6" fill="#0D0E11" />
        <circle cx="120" cy="248" r="4" fill="#10B981" />
      </svg>
    </div>
  );
};
