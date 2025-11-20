import React from 'react';
import { GameStatus, CharacterDef } from '../types';
import { CHARACTERS } from '../constants';

interface BirdProps {
  y?: number; // Optional for menu preview
  velocity?: number; // Optional for menu preview
  status?: GameStatus; // Optional for menu preview
  characterId: string;
  scale?: number;
}

export const Bird: React.FC<BirdProps> = ({ 
  y = 0, 
  velocity = 0, 
  status = GameStatus.PLAYING, 
  characterId,
  scale = 1
}) => {
  const charConfig = CHARACTERS.find(c => c.id === characterId) || CHARACTERS[0];
  const { colors } = charConfig;

  let rotation = 0;
  if (status === GameStatus.PLAYING || status === GameStatus.GAME_OVER) {
    rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, (velocity * 0.1)));
  }
  const rotationDeg = rotation * (180 / Math.PI);
  
  const flapDuration = status === GameStatus.PLAYING ? '0.2s' : '0.5s';
  const isFlapping = status === GameStatus.PLAYING || status === GameStatus.START;

  // Unique IDs for gradients to allow multiple birds on screen (e.g., in menu)
  const uniqueId = `bird-${characterId}-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div
      className="absolute z-30 transition-transform duration-75 ease-linear will-change-transform origin-center"
      style={{
        top: y,
        left: status === GameStatus.START ? '50%' : '50px', // Centered in menu, fixed in game
        marginLeft: status === GameStatus.START ? '-22px' : '0', // Offset for centering
        width: 44,
        height: 34,
        transform: `scale(${scale}) rotate(${rotationDeg}deg)`,
        filter: 'drop-shadow(0px 4px 4px rgba(0,0,0,0.3))'
      }}
    >
      {/* Vector Bird */}
      <svg viewBox="0 0 44 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <radialGradient id={`bodyGrad-${uniqueId}`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(22 17) rotate(90) scale(17 22)">
            <stop stopColor={colors.bodyFrom} />
            <stop offset="1" stopColor={colors.bodyTo} />
          </radialGradient>
          <linearGradient id={`wingGrad-${uniqueId}`} x1="0" y1="0" x2="0" y2="1">
             <stop stopColor={colors.wingFrom} />
             <stop offset="1" stopColor={colors.wingTo} />
          </linearGradient>
        </defs>

        {/* Main Body */}
        <path d="M2 17C2 8.71573 8.71573 2 17 2H27C35.2843 2 42 8.71573 42 17C42 25.2843 35.2843 32 27 32H17C8.71573 32 2 25.2843 2 17Z" fill={`url(#bodyGrad-${uniqueId})`} stroke="black" strokeWidth="2"/>
        
        {/* Eye Background */}
        <circle cx="32" cy="12" r="7" fill={colors.eye} stroke="black" strokeWidth="2"/>
        
        {/* Eye Pupil */}
        <circle cx="34" cy="12" r="2" fill="black"/>

        {/* Beak */}
        <path d="M38 18L43 21L38 24V18Z" fill={colors.beak} stroke="black" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M38 24L41 26L38 28V24Z" fill="#EA580C" stroke="black" strokeWidth="2" strokeLinejoin="round"/>

        {/* Wing (Animated) */}
        <g style={{ transformOrigin: '15px 20px', animation: isFlapping ? `flap ${flapDuration} infinite alternate ease-in-out` : 'none' }}>
           <path d="M6 20C6 16.6863 8.68629 14 12 14H24C27.3137 14 30 16.6863 30 20C30 23.3137 27.3137 26 24 26H12C8.68629 26 6 23.3137 6 20Z" fill={`url(#wingGrad-${uniqueId})`} stroke="black" strokeWidth="2"/>
        </g>
      </svg>
      
      <style>{`
        @keyframes flap {
          0% { transform: rotate(0deg) translateY(0); }
          100% { transform: rotate(-20deg) translateY(-4px); }
        }
      `}</style>
    </div>
  );
};