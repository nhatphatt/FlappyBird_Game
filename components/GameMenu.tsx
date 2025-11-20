import React from 'react';
import { GameStatus } from '../types';
import { Play, RotateCcw, Trophy, Users } from 'lucide-react';
import { CHARACTERS } from '../constants';
import { Bird } from './Bird';

interface GameMenuProps {
  status: GameStatus;
  score: number;
  highScore: number;
  onStart: () => void;
  onRestart: () => void;
  selectedCharId: string;
  onSelectChar: (id: string) => void;
}

export const GameMenu: React.FC<GameMenuProps> = ({ 
  status, 
  score, 
  highScore, 
  onStart, 
  onRestart,
  selectedCharId,
  onSelectChar
}) => {
  
  // Start Screen
  if (status === GameStatus.START) {
    return (
      <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500 w-full max-w-md px-4">
        {/* Logo */}
        <div className="relative mb-8 transform hover:scale-105 transition-transform duration-500">
           <div className="absolute -inset-4 bg-blue-500/20 blur-xl rounded-full animate-pulse"></div>
           <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-200 drop-shadow-lg pixel-font tracking-wider text-center leading-tight stroke-text">
             SKY<br/>GLIDE
           </h1>
        </div>
        
        <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)] w-full transform transition-all duration-300">
           
           {/* Character Selector */}
           <div className="mb-6">
              <div className="flex items-center justify-center gap-2 mb-3 opacity-80">
                  <Users size={16} className="text-white" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white">Select Pilot</span>
              </div>
              <div className="flex justify-between gap-2 bg-black/20 p-2 rounded-xl overflow-x-auto no-scrollbar">
                  {CHARACTERS.map((char) => (
                      <button
                        key={char.id}
                        onClick={(e) => { e.stopPropagation(); onSelectChar(char.id); }}
                        className={`relative w-14 h-14 rounded-lg transition-all duration-200 flex-shrink-0 overflow-hidden group border-2 ${
                            selectedCharId === char.id 
                            ? 'bg-white/20 border-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)] scale-110 z-10' 
                            : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/30'
                        }`}
                      >
                        {/* Bird Preview within Button */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <Bird 
                                status={GameStatus.START} // Static pose
                                characterId={char.id} 
                                scale={0.6}
                            />
                        </div>
                        {selectedCharId === char.id && (
                            <div className="absolute bottom-0 w-full h-1 bg-yellow-400"></div>
                        )}
                      </button>
                  ))}
              </div>
              <div className="text-center mt-2">
                  <span className="text-white font-bold text-sm drop-shadow-md">
                      {CHARACTERS.find(c => c.id === selectedCharId)?.name}
                  </span>
              </div>
           </div>
           
           <button 
            onClick={(e) => { e.stopPropagation(); onStart(); }}
            className="group relative w-full flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-[#73bf2e] to-[#5a9624] hover:to-[#6ac11c] rounded-xl text-xl shadow-[0_4px_0_#3f6a18] hover:shadow-[0_2px_0_#3f6a18] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none overflow-hidden"
           >
             <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
             <Play className="mr-2 fill-white w-6 h-6" /> PLAY
           </button>
        </div>
      </div>
    );
  }

  // Game Over Screen
  if (status === GameStatus.GAME_OVER) {
    const isNewBest = score > 0 && score >= highScore;

    return (
      <div className="text-center px-4 w-full max-w-md animate-in slide-in-from-bottom-10 fade-in duration-500">
        <h2 className="text-5xl font-bold text-white mb-6 drop-shadow-[0_4px_0_rgba(0,0,0,0.5)] pixel-font tracking-widest stroke-text-sm">
          GAME OVER
        </h2>
        
        <div className="bg-slate-900/80 backdrop-blur-xl p-1 rounded-3xl border border-white/10 shadow-2xl">
          <div className="bg-gradient-to-b from-white/10 to-white/5 p-6 rounded-[20px]">
            
             {/* Score Cards */}
             <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-800/50 p-4 rounded-2xl border border-white/5 flex flex-col items-center justify-center">
                    <p className="text-orange-400 font-bold text-xs uppercase tracking-widest mb-1">Score</p>
                    <p className="text-4xl text-white font-black pixel-font">{score}</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-2xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
                    {isNewBest && <div className="absolute inset-0 bg-yellow-500/20 animate-pulse"></div>}
                    <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-1 flex items-center gap-1">
                        <Trophy size={12} /> Best
                    </p>
                    <p className="text-4xl text-white font-black pixel-font">{highScore}</p>
                </div>
             </div>

             {isNewBest && (
               <div className="mb-6 bg-gradient-to-r from-orange-500 to-yellow-500 text-white text-sm font-bold py-1 px-4 rounded-full inline-block shadow-lg animate-bounce">
                  NEW RECORD! 🎉
               </div>
             )}

             <div className="flex gap-3">
               <button 
                onClick={(e) => { e.stopPropagation(); onRestart(); }}
                className="flex-1 inline-flex items-center justify-center px-6 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-sky-400 to-blue-500 hover:to-blue-400 rounded-xl text-lg shadow-[0_4px_0_#0369a1] hover:shadow-[0_2px_0_#0369a1] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none"
               >
                 <RotateCcw className="mr-2" size={20} /> REPLAY
               </button>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};