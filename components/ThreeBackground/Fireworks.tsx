import * as THREE from 'three';
import { Firework } from './types';

export function createFirework(scene: THREE.Scene): Firework {
  const particleCount: number = 100;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const velocities: Array<{ x: number; y: number; z: number }> = [];

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = 0;
    positions[i + 1] = 0;
    positions[i + 2] = 0;
    
    velocities.push({
      x: (Math.random() - 0.5) * 0.3,
      y: (Math.random() - 0.5) * 0.3,
      z: (Math.random() - 0.5) * 0.3
    });
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  
  const material = new THREE.PointsMaterial({
    size: 0.2,
    color: new THREE.Color(Math.random(), Math.random(), Math.random()),
    transparent: true,
    opacity: 1
  });

  const particles = new THREE.Points(geometry, material);
  particles.position.set(
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 10,
    (Math.random() - 0.5) * 10
  );
  
  scene.add(particles);
  
  return { particles, velocities, life: 1 };
}

export function updateFireworks(
  fireworks: Firework[],
  scene: THREE.Scene
): void {
  fireworks.forEach((fw: Firework, index: number) => {
    const positions = fw.particles.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += fw.velocities[i / 3].x;
      positions[i + 1] += fw.velocities[i / 3].y;
      positions[i + 2] += fw.velocities[i / 3].z;
      
      fw.velocities[i / 3].y -= 0.002; // Gravity
    }
    
    fw.particles.geometry.attributes.position.needsUpdate = true;
    fw.life -= 0.01;
    (fw.particles.material as THREE.PointsMaterial).opacity = fw.life;

    if (fw.life <= 0) {
      scene.remove(fw.particles);
      fireworks.splice(index, 1);
    }
  });
}