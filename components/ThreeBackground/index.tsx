'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createFirework, updateFireworks } from './Fireworks';
import { animateLights, createLights } from './Lights';
import { createStars } from './Stars';
import { Firework, ThreeBackgroundProps } from './types';

export default function ThreeBackground({ showNewYear }: ThreeBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Create stars
    const stars = createStars();
    scene.add(stars);

    // Create lights
    const { ambientLight, pointLight1, pointLight2 } = createLights();
    scene.add(ambientLight);
    scene.add(pointLight1);
    scene.add(pointLight2);

    // Fireworks array
    const fireworks: Firework[] = [];

    camera.position.z = 15;

    // Animation loop
    let animationId: number;
    const animate = (): void => {
      animationId = requestAnimationFrame(animate);

      // Rotate stars
      stars.rotation.y += 0.0005;
      stars.rotation.x += 0.0002;

      // Animate lights
      animateLights(pointLight1, pointLight2);

      // Update fireworks
      updateFireworks(fireworks, scene);

      // Create new fireworks when showing new year
      if (showNewYear && Math.random() > 0.95 && fireworks.length < 5) {
        const newFirework = createFirework(scene);
        fireworks.push(newFirework);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = (): void => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [showNewYear]);

  return <div ref={mountRef} className="absolute inset-0" />;
}