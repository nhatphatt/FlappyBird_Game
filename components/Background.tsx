import React, { useMemo } from 'react';
import { GameStatus } from '../types';

interface BackgroundProps {
  score: number;
  status: GameStatus;
}

export const Background: React.FC<BackgroundProps> = ({ score, status }) => {
  // Infinite Rotation Logic:
  // 20 points = 1 full cycle (360 deg). 1 point = 18 deg.
  // We do NOT use modulo for the rotation angle to prevent snapping back to 0.
  // We multiply score directly. CSS transition handles the smoothness.
  const rotation = score * 18;

  // Cycle State for Colors (still need modulo here to determine Day/Night phases)
  // 0-10: Day -> Sunset
  // 10-20: Night -> Sunrise
  const cyclePos = score % 20;
  const isNight = cyclePos >= 10;
  const isPlaying = status === GameStatus.PLAYING;

  // Smooth gradient transitions based on cycle position
  const getSkyGradient = () => {
    if (cyclePos < 4) return "from-sky-300 via-blue-400 to-blue-600"; // Bright Day
    if (cyclePos < 8) return "from-blue-400 via-orange-300 to-purple-500"; // Late Afternoon
    if (cyclePos < 10) return "from-orange-400 via-red-400 to-purple-900"; // Sunset
    if (cyclePos < 14) return "from-slate-900 via-purple-950 to-black"; // Deep Night
    if (cyclePos < 18) return "from-indigo-900 via-slate-800 to-slate-900"; // Pre-dawn
    return "from-pink-300 via-orange-200 to-blue-300"; // Sunrise
  };

  // Stars configuration
  const stars = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      top: Math.random() * 60 + '%', // Keep stars mostly in upper sky
      left: Math.random() * 100 + '%',
      size: Math.random() * 2 + 0.5 + 'px',
      opacity: Math.random(),
      blinkDuration: Math.random() * 3 + 2 + 's',
      delay: Math.random() * 2 + 's'
    }));
  }, []);

  // Cloud configuration
  const clouds = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      top: Math.random() * 30 + 5 + '%',
      left: Math.random() * 100 + '%',
      scale: Math.random() * 0.6 + 0.4,
      opacity: Math.random() * 0.3 + 0.4,
      speed: Math.random() * 30 + 60 + 's'
    }));
  }, []);

  return (
    <div className={`absolute inset-0 bg-gradient-to-b ${getSkyGradient()} transition-colors duration-[2000ms] ease-in-out overflow-hidden`}>
      
      {/* Stars (Only visible at night) */}
      <div className={`absolute inset-0 transition-opacity duration-[2500ms] ${isNight ? 'opacity-100' : 'opacity-0'}`}>
         {stars.map(star => (
           <div 
             key={star.id}
             className="absolute bg-white rounded-full blur-[0.5px]"
             style={{
               top: star.top,
               left: star.left,
               width: star.size,
               height: star.size,
               opacity: star.opacity,
               animation: `blink ${star.blinkDuration} infinite ease-in-out ${star.delay}`
             }}
           />
         ))}
      </div>

      {/* CELESTIAL BODY CONTAINER - Rotates Infinitely */}
      <div 
        className="absolute top-[60%] left-1/2 w-[130vh] h-[130vh] -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-out will-change-transform"
        style={{ transform: `translate(-50%, -50%) rotate(${rotation}deg)` }}
      >
        {/* SUN (Top) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
           <div className="relative w-28 h-28">
              {/* Core */}
              <div className="absolute inset-0 bg-yellow-300 rounded-full shadow-[0_0_80px_rgba(253,224,71,0.8)]"></div>
              {/* Rays */}
              <div className="absolute -inset-4 bg-yellow-100/30 rounded-full blur-md animate-pulse"></div>
           </div>
        </div>

        {/* MOON (Bottom - 180 deg opposite) */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-180">
           <div className="relative w-24 h-24">
              {/* Glow */}
              <div className="absolute inset-0 bg-slate-100 rounded-full shadow-[0_0_50px_rgba(255,255,255,0.5)]"></div>
              {/* Craters */}
              <div className="absolute top-4 left-3 w-5 h-5 bg-slate-200/80 rounded-full"></div>
              <div className="absolute bottom-6 right-5 w-7 h-7 bg-slate-200/80 rounded-full"></div>
              <div className="absolute top-10 right-3 w-3 h-3 bg-slate-200/80 rounded-full"></div>
           </div>
        </div>
      </div>

      {/* BACKGROUND CLOUDS (Moving slowly) */}
      {clouds.map(cloud => (
        <div
          key={cloud.id}
          className="absolute"
          style={{
            top: cloud.top,
            left: cloud.left,
            opacity: cloud.opacity,
            transform: `scale(${cloud.scale})`,
            animation: `moveClouds ${cloud.speed} linear infinite`,
            animationPlayState: isPlaying ? 'running' : 'paused'
          }}
        >
           <div className="text-white filter blur-[1px]">
              {/* Cloud Shape SVG */}
              <svg width="200" height="100" viewBox="0 0 200 100" className="fill-current">
                 <path d="M20,80 Q40,40 70,60 Q90,20 130,40 Q160,20 180,60 Q200,70 180,90 H20 Z" />
              </svg>
           </div>
        </div>
      ))}

      {/* MOUNTAINS - Layered Parallax */}
      <div className="absolute bottom-36 w-full h-[50vh] pointer-events-none">
         {/* Layer 3: Far Mountains (Faded) */}
         <div className={`absolute bottom-0 w-[120%] h-full transition-colors duration-[2000ms] ${isNight ? 'text-slate-800/60' : 'text-indigo-300/60'}`} style={{ left: '-10%' }}>
            <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-full fill-current">
               <path d="M0,400 L0,150 Q200,50 400,180 T800,120 T1200,200 V400 Z" />
            </svg>
         </div>

         {/* Layer 2: Mid Mountains (Detailed) */}
         <div className={`absolute bottom-[-20px] w-[150%] h-[90%] transition-colors duration-[2000ms] ${isNight ? 'text-slate-900' : 'text-indigo-400'}`} style={{ left: '-20%' }}>
            <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-full fill-current">
               <defs>
                  <linearGradient id="midMountainGrad" x1="0" x2="0" y1="0" y2="1">
                     <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
                     <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
                  </linearGradient>
               </defs>
               <path d="M0,400 L0,200 L150,100 L300,220 L450,120 L600,250 L800,150 L1000,280 L1200,180 V400 Z" fill="url(#midMountainGrad)"/>
            </svg>
         </div>

         {/* Layer 1: Near Mountains/Islands (Dark silhouette) */}
         <div className={`absolute bottom-[-40px] w-[180%] h-[80%] transition-colors duration-[2000ms] ${isNight ? 'text-black' : 'text-indigo-600'}`} style={{ left: '-5%' }}>
            <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-full fill-current">
               <path d="M0,400 L0,280 C100,250 200,300 300,260 S500,200 600,280 S800,240 900,300 S1100,280 1200,320 V400 Z" />
            </svg>
         </div>
      </div>

      {/* SEA - Enhanced with Shimmer */}
      <div className="absolute bottom-36 w-full h-32 overflow-hidden z-0">
          {/* Base Water Color */}
          <div className={`absolute inset-0 transition-colors duration-[2000ms] ${isNight ? 'bg-blue-950' : 'bg-blue-500'}`}></div>
          
          {/* Shimmer Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

          {/* Animated Waves */}
          <div className="absolute top-0 w-[200%] h-full flex opacity-30 animate-wave">
             <div className={`w-1/2 h-full ${isNight ? 'bg-blue-800' : 'bg-blue-300'} [mask-image:linear-gradient(to_bottom,transparent,black)]`} style={{ clipPath: 'polygon(0 0, 10% 10%, 20% 0, 30% 10%, 40% 0, 50% 10%, 60% 0, 70% 10%, 80% 0, 90% 10%, 100% 0, 100% 100%, 0 100%)' }}></div>
             <div className={`w-1/2 h-full ${isNight ? 'bg-blue-800' : 'bg-blue-300'} [mask-image:linear-gradient(to_bottom,transparent,black)]`} style={{ clipPath: 'polygon(0 0, 10% 10%, 20% 0, 30% 10%, 40% 0, 50% 10%, 60% 0, 70% 10%, 80% 0, 90% 10%, 100% 0, 100% 100%, 0 100%)' }}></div>
          </div>

          {/* Secondary slower waves */}
          <div className="absolute top-4 w-[200%] h-full flex opacity-20 animate-wave-slow">
             <div className={`w-1/2 h-full ${isNight ? 'bg-blue-400' : 'bg-white'} [mask-image:linear-gradient(to_bottom,transparent,black)]`} style={{ clipPath: 'polygon(0 10%, 10% 0, 20% 10%, 30% 0, 40% 10%, 50% 0, 60% 10%, 70% 0, 80% 10%, 90% 0, 100% 10%, 100% 100%, 0 100%)' }}></div>
             <div className={`w-1/2 h-full ${isNight ? 'bg-blue-400' : 'bg-white'} [mask-image:linear-gradient(to_bottom,transparent,black)]`} style={{ clipPath: 'polygon(0 10%, 10% 0, 20% 10%, 30% 0, 40% 10%, 50% 0, 60% 10%, 70% 0, 80% 10%, 90% 0, 100% 10%, 100% 100%, 0 100%)' }}></div>
          </div>
      </div>

      <style>{`
        @keyframes moveClouds {
          from { transform: translateX(0) scale(var(--scale, 1)); }
          to { transform: translateX(-120vw) scale(var(--scale, 1)); }
        }
        @keyframes blink {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes wave {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        .animate-wave {
            animation: wave 4s linear infinite;
        }
        .animate-wave-slow {
            animation: wave 7s linear infinite;
        }
      `}</style>
    </div>
  );
};