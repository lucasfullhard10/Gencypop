import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  iconSize?: number;
}

// Arquivo oficial enviado pelo proprietário da Gencypop.
const OFFICIAL_LOGO = '/images/gencypop-logo.webp';

export const Logo: React.FC<LogoProps> = ({ className = '', showText = true, iconSize = 38 }) => (
  <img
    src={OFFICIAL_LOGO}
    alt="Gencypop"
    className={`block h-auto object-contain select-none ${className}`}
    style={{
      width: showText ? 'auto' : iconSize,
      height: showText ? 58 : iconSize,
      maxWidth: showText ? 190 : iconSize,
    }}
    draggable={false}
  />
);
