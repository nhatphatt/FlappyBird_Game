import React from 'react';
import { PIPE_WIDTH, PIPE_GAP } from '../constants';

interface PipeProps {
  x: number;
  topHeight: number;
}

export const Pipe: React.FC<PipeProps> = ({ x, topHeight }) => {
  // Gradient styles for the 3D look
  const pipeBodyStyle = "bg-gradient-to-r from-green-700 via-green-500 to-green-800";
  const pipeCapStyle = "bg-gradient-to-r from-green-600 via-green-400 to-green-700";

  return (
    <div
      className="absolute top-0 h-full"
      style={{
        left: x,
        width: PIPE_WIDTH,
      }}
    >
      {/* Top Pipe */}
      <div className="absolute top-0 w-full filter drop-shadow-[4px_4px_4px_rgba(0,0,0,0.4)]" style={{ height: topHeight }}>
        {/* Body */}
        <div className={`w-full h-full border-x-2 border-black ${pipeBodyStyle} relative overflow-hidden`}>
           {/* Specular Highlight */}
           <div className="absolute top-0 left-2 w-2 h-full bg-white/30 blur-[1px]"></div>
           <div className="absolute top-0 right-2 w-1 h-full bg-black/20"></div>
        </div>
        
        {/* Cap */}
        <div className={`absolute bottom-0 left-[-4px] w-[calc(100%+8px)] h-8 border-2 border-black ${pipeCapStyle}`}>
            {/* Cap Details */}
            <div className="absolute top-0 left-2 w-2 h-full bg-white/30 blur-[1px]"></div>
            <div className="absolute bottom-1 w-full h-[2px] bg-black/10"></div>
        </div>
      </div>

      {/* Bottom Pipe */}
      <div
        className="absolute w-full filter drop-shadow-[4px_4px_4px_rgba(0,0,0,0.4)]"
        style={{ 
            top: topHeight + PIPE_GAP,
            bottom: 0 
        }}
      >
        {/* Cap */}
        <div className={`absolute top-0 left-[-4px] w-[calc(100%+8px)] h-8 border-2 border-black ${pipeCapStyle} z-10`}>
             <div className="absolute top-0 left-2 w-2 h-full bg-white/30 blur-[1px]"></div>
             <div className="absolute top-1 w-full h-[2px] bg-white/20"></div>
        </div>

        {/* Body */}
        <div className={`w-full h-full border-x-2 border-black ${pipeBodyStyle} relative mt-[-2px]`}>
            <div className="absolute top-0 left-2 w-2 h-full bg-white/30 blur-[1px]"></div>
            <div className="absolute top-0 right-2 w-1 h-full bg-black/20"></div>
        </div>
      </div>
    </div>
  );
};