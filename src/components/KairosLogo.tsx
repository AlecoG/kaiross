import React from 'react';

interface KairosLogoProps {
  className?: string;
}

export const KairosLogo: React.FC<KairosLogoProps> = ({ className = "h-16" }) => {
  return (
    <svg 
      viewBox="0 0 400 120" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kairos Barber Studio Logo"
    >
      <text 
        x="50%" 
        y="78%" 
        textAnchor="middle" 
        fontFamily="'Playfair Display', Didot, 'Bodoni MT', Georgia, serif" 
        fontWeight="500" 
        fontSize="105" 
        letterSpacing="-0.03em"
      >
        Kairos
      </text>
    </svg>
  );
};
