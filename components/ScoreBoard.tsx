import React, { useEffect, useState } from 'react';
import { GameStatus } from '../types';

interface ScoreBoardProps {
  score: number;
  highScore: number;
  status: GameStatus;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, highScore, status }) => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setScale(1.3);
    const timer = setTimeout(() => setScale(1), 150);
    return () => clearTimeout(timer);
  }, [score]);

  if (status === GameStatus.GAME_OVER) return null;

  return (
    <div className="absolute top-12 w-full text-center z-40 flex flex-col items-center pointer-events-none">
      <div 
        className="text-7xl font-bold text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.4)] pixel-font select-none transition-transform duration-150"
        style={{ transform: `scale(${scale})` }}
      >
        {score}
      </div>
      {status === GameStatus.START && highScore > 0 && (
        <div className="mt-2 text-sm font-bold text-white bg-black/40 backdrop-blur-sm px-4 py-1 rounded-full border border-white/10">
            BEST: {highScore}
        </div>
      )}
    </div>
  );
};