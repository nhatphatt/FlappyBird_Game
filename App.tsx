import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Bird } from './components/Bird';
import { Pipe } from './components/Pipe';
import { Background } from './components/Background';
import { ScoreBoard } from './components/ScoreBoard';
import { GameMenu } from './components/GameMenu';
import { GRAVITY, JUMP_STRENGTH, PIPE_SPAWN_RATE, PIPE_GAP, PIPE_WIDTH, GAME_SPEED, CHARACTERS } from './constants';
import { GameStatus, Particle } from './types';
import { Volume2, VolumeX } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.START);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [birdY, setBirdY] = useState(300);
  const [birdVelocity, setBirdVelocity] = useState(0);
  const [pipes, setPipes] = useState<{ x: number; topHeight: number; passed: boolean }[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedCharId, setSelectedCharId] = useState<string>(CHARACTERS[0].id);
  
  // Visual Effects State
  const [particles, setParticles] = useState<Particle[]>([]);
  const [shake, setShake] = useState(false);
  const [flash, setFlash] = useState(false);

  const requestRef = useRef<number>();
  const lastTimeRef = useRef<number>();
  const spawnTimerRef = useRef<number>(0);
  const particleIdRef = useRef<number>(0);
  
  // Constants for layout
  const GROUND_HEIGHT = 144;

  // --- Audio System ---
  const playSound = useCallback((type: 'jump' | 'crash' | 'score') => {
    if (!soundEnabled) return;
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const audioCtx = new AudioContext();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === 'jump') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(400, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'crash') {
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(100, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.3);
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.3);
    } else if (type === 'score') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(1000, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    }
  }, [soundEnabled]);

  // --- Particle System ---
  const spawnParticles = (x: number, y: number, type: 'jump' | 'crash', count: number) => {
    const newParticles: Particle[] = [];
    const charConfig = CHARACTERS.find(c => c.id === selectedCharId) || CHARACTERS[0];
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = type === 'crash' ? Math.random() * 5 + 2 : Math.random() * 2 + 1;
      // Use character colors for particles
      const color = type === 'crash' 
        ? (Math.random() > 0.5 ? charConfig.colors.bodyFrom : charConfig.colors.wingFrom) 
        : '#FFFFFF';

      newParticles.push({
        id: particleIdRef.current++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        color: color,
        size: Math.random() * 6 + 4, // Slightly bigger, blocky particles
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  };

  const resetGame = () => {
    setStatus(GameStatus.START);
    setBirdY(window.innerHeight / 2 - 50);
    setBirdVelocity(0);
    setPipes([]);
    setScore(0);
    spawnTimerRef.current = 0;
    setParticles([]);
    setShake(false);
    setFlash(false);
  };

  const startGame = () => {
    resetGame();
    setStatus(GameStatus.PLAYING);
    lastTimeRef.current = performance.now();
    spawnParticles(50 + 20, window.innerHeight / 2 - 50, 'jump', 5);
  };

  const jump = useCallback(() => {
    if (status === GameStatus.PLAYING) {
      setBirdVelocity(JUMP_STRENGTH);
      playSound('jump');
      spawnParticles(50 + 10, birdY + 15, 'jump', 3);
    } else if (status === GameStatus.START) {
      startGame();
      setBirdVelocity(JUMP_STRENGTH);
      playSound('jump');
    }
  }, [status, birdY, playSound]);

  const gameOver = useCallback(async () => {
    setStatus(GameStatus.GAME_OVER);
    playSound('crash');
    setShake(true);
    setFlash(true);
    spawnParticles(50 + 20, birdY + 15, 'crash', 30);
    setTimeout(() => setShake(false), 500);
    setTimeout(() => setFlash(false), 100);

    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('skyGlideHighScore', score.toString());
    }
  }, [score, highScore, birdY, playSound]);

  const updateGame = useCallback((time: number) => {
    const deltaTime = time - (lastTimeRef.current || time);
    lastTimeRef.current = time;
    const dt = Math.min(deltaTime / 16.67, 2); 

    if (status === GameStatus.PLAYING) {
      // Update Bird
      setBirdY(y => {
        const newY = y + birdVelocity * dt;
        // Floor collision
        if (newY > window.innerHeight - GROUND_HEIGHT) { 
          gameOver();
          return window.innerHeight - GROUND_HEIGHT;
        }
        // Ceiling collision
        if (newY < -20) {
          return -20;
        }
        return newY;
      });

      setBirdVelocity(v => v + GRAVITY * dt);

      // Update Pipes
      spawnTimerRef.current += deltaTime;
      setPipes(prevPipes => {
        let newPipes = prevPipes
          .map(pipe => ({ ...pipe, x: pipe.x - GAME_SPEED * dt }))
          .filter(pipe => pipe.x + PIPE_WIDTH > -100);

        if (spawnTimerRef.current > PIPE_SPAWN_RATE) {
          spawnTimerRef.current = 0;
          const minPipeHeight = 80;
          const maxPipeHeight = window.innerHeight - GROUND_HEIGHT - PIPE_GAP - minPipeHeight;
          const validMaxHeight = Math.max(minPipeHeight, maxPipeHeight);
          const randomHeight = Math.floor(Math.random() * (validMaxHeight - minPipeHeight + 1)) + minPipeHeight;
          
          newPipes.push({
            x: window.innerWidth,
            topHeight: randomHeight,
            passed: false
          });
        }
        return newPipes;
      });
    }

    // Update Particles
    setParticles(prev => prev.map(p => ({
      ...p,
      x: p.x + p.vx * dt,
      y: p.y + p.vy * dt + (GRAVITY * 0.5 * dt),
      life: p.life - 0.02 * dt
    })).filter(p => p.life > 0));

  }, [status, birdVelocity, gameOver]);

  // Collision & Score Loop
  useEffect(() => {
    if (status !== GameStatus.PLAYING) return;

    const birdLeft = 50 + 5; 
    const birdRight = birdLeft + 30;
    
    pipes.forEach(pipe => {
      const pipeLeft = pipe.x + 5; 
      const pipeRight = pipe.x + PIPE_WIDTH - 5;

      if (birdRight > pipeLeft && birdLeft < pipeRight) {
        const topPipeBottom = pipe.topHeight;
        const bottomPipeTop = pipe.topHeight + PIPE_GAP;

        if (birdY + 10 < topPipeBottom || birdY + 24 > bottomPipeTop) {
           gameOver();
        }
      }

      if (!pipe.passed && birdLeft > pipeRight) {
        setScore(s => s + 1);
        playSound('score');
        pipe.passed = true;
      }
    });
  }, [birdY, pipes, status, gameOver, playSound]);

  useEffect(() => {
    const animate = (time: number) => {
      requestRef.current = requestAnimationFrame(animate);
      updateGame(time);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [updateGame]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };
    const handleTouchStart = (e: TouchEvent) => {
       if ((e.target as HTMLElement).closest('button')) return;
       jump();
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart);

    const savedHigh = localStorage.getItem('skyGlideHighScore');
    if (savedHigh) setHighScore(parseInt(savedHigh, 10));
    
    const savedChar = localStorage.getItem('skyGlideChar');
    if (savedChar && CHARACTERS.find(c => c.id === savedChar)) {
        setSelectedCharId(savedChar);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, [jump]);

  const handleSelectChar = (id: string) => {
      setSelectedCharId(id);
      localStorage.setItem('skyGlideChar', id);
  }

  return (
    <div className={`relative w-full h-screen overflow-hidden bg-slate-900 selection:bg-transparent ${shake ? 'shake-screen' : ''}`}>
      
      <div className={`absolute inset-0 bg-white z-50 pointer-events-none transition-opacity duration-100 ${flash ? 'opacity-80' : 'opacity-0'}`}></div>

      <Background score={score} status={status} />
      
      <div className="relative w-full h-full z-10">
        
        {particles.map(p => (
          <div 
            key={p.id}
            className="absolute pointer-events-none"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              opacity: p.life,
              transform: `scale(${p.life})`,
              // No rounded-full, making them square pixels
            }}
          />
        ))}

        {/* Main Game Bird */}
        <Bird 
            y={birdY} 
            velocity={birdVelocity} 
            status={status} 
            characterId={selectedCharId} 
        />
        
        {pipes.map((pipe, i) => (
          <Pipe key={i} x={pipe.x} topHeight={pipe.topHeight} />
        ))}

        {/* Ground - Minecraft Style */}
        <div className="absolute bottom-0 w-full h-36 z-20 overflow-hidden">
             <div 
                className={`w-full h-full relative ${status === GameStatus.PLAYING ? 'animate-ground' : 'paused'}`}
                style={{
                   // Minecraft Grass Block Pattern: 48px wide repeat
                   // Top 16px Green, Rest Brown, with pixel overhang details
                   backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='144'%3E%3Crect width='48' height='144' fill='%23795548'/%3E%3Crect width='48' height='16' fill='%235ba746'/%3E%3Crect x='0' y='16' width='4' height='4' fill='%235ba746'/%3E%3Crect x='8' y='16' width='8' height='4' fill='%235ba746'/%3E%3Crect x='20' y='16' width='4' height='8' fill='%235ba746'/%3E%3Crect x='28' y='16' width='8' height='4' fill='%235ba746'/%3E%3Crect x='40' y='16' width='4' height='6' fill='%235ba746'/%3E%3Crect x='4' y='40' width='4' height='4' fill='rgba(0,0,0,0.1)'/%3E%3Crect x='24' y='60' width='4' height='4' fill='rgba(0,0,0,0.1)'/%3E%3Crect x='36' y='30' width='4' height='4' fill='rgba(0,0,0,0.1)'/%3E%3Crect x='12' y='90' width='4' height='4' fill='rgba(0,0,0,0.1)'/%3E%3C/svg%3E")`,
                   backgroundSize: '48px 144px',
                   imageRendering: 'pixelated'
                }}
             >
                {/* Top shadow for depth */}
                <div className="absolute top-0 w-full h-1 bg-white/10"></div>
             </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full z-30 pointer-events-none">
        <div className="absolute top-4 left-4 pointer-events-auto cursor-pointer p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition-all active:scale-95 shadow-lg group"
             onClick={() => setSoundEnabled(!soundEnabled)}>
          {soundEnabled ? 
            <Volume2 size={20} className="text-white group-hover:text-yellow-300 transition-colors" /> : 
            <VolumeX size={20} className="text-white/50" />
          }
        </div>
        <ScoreBoard score={score} highScore={highScore} status={status} />
        
        {(status === GameStatus.START || status === GameStatus.GAME_OVER) && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px] pointer-events-auto transition-all duration-500">
            <GameMenu 
              status={status} 
              score={score} 
              highScore={highScore} 
              onStart={jump} 
              onRestart={resetGame}
              selectedCharId={selectedCharId}
              onSelectChar={handleSelectChar}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;