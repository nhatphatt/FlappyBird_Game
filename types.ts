export enum GameStatus {
  START = 'START',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER'
}

export interface PipeData {
  x: number;
  topHeight: number;
  passed: boolean;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 0 to 1
  color: string;
  size: number;
}

export interface CharacterDef {
  id: string;
  name: string;
  colors: {
    bodyFrom: string;
    bodyTo: string;
    wingFrom: string;
    wingTo: string;
    beak: string;
    eye: string;
  };
}