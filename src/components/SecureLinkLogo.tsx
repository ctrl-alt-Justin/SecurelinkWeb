import React from 'react';

interface SecureLinkLogoProps {
  theme?: 'dark' | 'light';
  showWordmark?: boolean;
  className?: string;
}

export const SecureLinkLogo: React.FC<SecureLinkLogoProps> = ({
  theme = 'dark',
  showWordmark = true,
  className = '',
}) => {
  const strokeMain = theme === 'light' ? '#0B0C0E' : '#F5F5F7';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Rounded Shield */}
        <path
          d="M24 5C24 5 34.2 8 38.8 9.7C39.9 10.1 40.6 11.2 40.6 12.4V22.6C40.6 31.8 33.9 39.6 24.9 42.7C24.3 42.9 23.7 42.9 23.1 42.7C14.1 39.6 7.4 31.8 7.4 22.6V12.4C7.4 11.2 8.1 10.1 9.2 9.7C13.8 8 24 5 24 5Z"
          stroke={strokeMain}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Interlocking Link */}
        <rect
          x="14.5"
          y="16.8"
          width="11.2"
          height="7.2"
          rx="3.6"
          stroke={strokeMain}
          strokeWidth="1.9"
        />
        <rect
          x="22.3"
          y="24"
          width="11.2"
          height="7.2"
          rx="3.6"
          stroke="#10B981"
          strokeWidth="1.9"
        />
        {/* Symmetric Waveform Bars */}
        <rect x="14.2" y="21.5" width="1.9" height="5" rx="0.95" fill={strokeMain} />
        <rect x="18.6" y="19" width="1.9" height="10" rx="0.95" fill={strokeMain} />
        <rect x="23" y="16.8" width="2" height="14.4" rx="1" fill="#10B981" />
        <rect x="27.5" y="19" width="1.9" height="10" rx="0.95" fill={strokeMain} />
        <rect x="31.9" y="21.5" width="1.9" height="5" rx="0.95" fill={strokeMain} />
      </svg>

      {showWordmark && (
        <span
          className={`text-base font-semibold tracking-[-0.02em] transition-colors duration-300 ${
            theme === 'light' ? 'text-[#0B0C0E]' : 'text-[#F5F5F7]'
          }`}
        >
          SecureLink
        </span>
      )}
    </div>
  );
};
