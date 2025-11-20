import { CharacterDef } from './types';

export const GRAVITY = 0.6;
export const JUMP_STRENGTH = -9; // Negative because Y grows downwards
export const GAME_SPEED = 4; // Pixels per frame (approx)
export const PIPE_SPAWN_RATE = 1500; // Milliseconds
export const PIPE_WIDTH = 60;
export const PIPE_GAP = 170; // Space between pipes

export const CHARACTERS: CharacterDef[] = [
  {
    id: 'classic',
    name: 'Classic',
    colors: {
      bodyFrom: '#FCD34D', // Yellow
      bodyTo: '#F59E0B',
      wingFrom: '#FFFFFF',
      wingTo: '#E5E7EB',
      beak: '#F97316',
      eye: '#FFFFFF'
    }
  },
  {
    id: 'jay',
    name: 'Sky Jay',
    colors: {
      bodyFrom: '#60A5FA', // Blue
      bodyTo: '#3B82F6',
      wingFrom: '#E0F2FE',
      wingTo: '#BAE6FD',
      beak: '#FBBF24',
      eye: '#FFFFFF'
    }
  },
  {
    id: 'cardinal',
    name: 'Red Fury',
    colors: {
      bodyFrom: '#F87171', // Red
      bodyTo: '#DC2626',
      wingFrom: '#FEE2E2',
      wingTo: '#FECACA',
      beak: '#FCD34D',
      eye: '#FFFFFF'
    }
  },
  {
    id: 'cyber',
    name: 'Bot-X',
    colors: {
      bodyFrom: '#475569', // Slate
      bodyTo: '#1E293B',
      wingFrom: '#34D399', // Neon Green Wing
      wingTo: '#059669',
      beak: '#34D399',
      eye: '#10B981' // Glowing eye
    }
  },
  {
    id: 'ender',
    name: 'Void',
    colors: {
      bodyFrom: '#A78BFA', // Purple
      bodyTo: '#7C3AED',
      wingFrom: '#1F2937',
      wingTo: '#111827',
      beak: '#F472B6',
      eye: '#8B5CF6'
    }
  }
];