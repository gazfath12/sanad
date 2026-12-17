import React from 'react';

interface IconProps {
  size?: number;
  stroke?: string;
  className?: string;
}

export const MushafIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    width="250"
    height="200"
    viewBox="0 0 250 200"
    role="img"
    aria-label="Mushaf di atas rehal"
    className={className}
  >
    <circle cx="125" cy="98" r="90" fill="#E8F5EA" />
    <path d="M70 180l90-70M180 180L90 110" stroke="#7A4A24" strokeWidth="13" strokeLinecap="round" />
    <path d="M35 70q50-25 90 8q40-33 90-8v52q-50-20-90 12q-40-32-90-12z" fill="#245C2E" />
    <path d="M45 68q45-18 80 14q35-32 80-14v42q-45-14-80 14q-35-28-80-14z" fill="#FFFDF4" />
    <path
      d="M125 82v42M60 80q28-5 50 9M60 94q28-5 50 9M140 89q22-14 50-9M140 103q22-14 50-9"
      stroke="#C99A3C"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const MosqueSilhouette: React.FC = () => (
  <svg
    width="100%"
    height="84"
    viewBox="0 0 350 84"
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
    fill="#fff"
    opacity=".22"
  >
    <path d="M0 84V70h40V30l8-14 8 14v40h50V55q0-25 34-40l8-13 8 13q34 15 34 40v15h70V30l8-14 8 14v40h52v14z" />
  </svg>
);

export const SearchCheckIcon: React.FC<IconProps> = ({ size = 22, stroke = '#245C2E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5M8 11l2 2 4-4" />
  </svg>
);

export const SanadTreeIcon: React.FC<IconProps> = ({ size = 22, stroke = '#245C2E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3a2 2 0 100 4 2 2 0 000-4zM5 17a2 2 0 100 4 2 2 0 000-4zM19 17a2 2 0 100 4 2 2 0 000-4zM12 7v5M12 12l-6 5M12 12l6 5" />
  </svg>
);

export const ShieldPauseIcon: React.FC<IconProps> = ({ size = 22, stroke = '#245C2E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM10 9v6M14 9v6" />
  </svg>
);

export const RadarPinIcon: React.FC<IconProps> = ({ size = 22, stroke = '#245C2E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M12 21s7-6 7-11a7 7 0 00-14 0c0 5 7 11 7 11zM12 8a2 2 0 100 4 2 2 0 000-4z" />
  </svg>
);

export const BotChatIcon: React.FC<IconProps> = ({ size = 22, stroke = '#245C2E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M4 5h16v11H9l-5 4zM8 10h8" />
  </svg>
);

export const BookOpenIcon: React.FC<IconProps> = ({ size = 22, stroke = '#245C2E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M3 6c4-2 7-1 9 1 2-2 5-3 9-1v13c-4-2-7-1-9 1-2-2-5-3-9-1zM12 7v13" />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ size = 22, stroke = '#245C2E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M4 11l8-7 8 7v9H4z" />
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({ size = 22, stroke = '#245C2E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c1-8 15-8 16 0" />
  </svg>
);
