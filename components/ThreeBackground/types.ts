import * as THREE from 'three';

export interface Firework {
  particles: THREE.Points;
  velocities: Array<{ x: number; y: number; z: number }>;
  life: number;
}

export interface ThreeBackgroundProps {
  showNewYear: boolean;
}