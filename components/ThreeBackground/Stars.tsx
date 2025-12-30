import * as THREE from 'three';

export function createStars(): THREE.Points {
  const starGeometry = new THREE.BufferGeometry();
  const starCount: number = 2000;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount * 3; i += 3) {
    starPositions[i] = (Math.random() - 0.5) * 100;
    starPositions[i + 1] = (Math.random() - 0.5) * 100;
    starPositions[i + 2] = (Math.random() - 0.5) * 100;
    
    const color = new THREE.Color();
    color.setHSL(Math.random(), 0.8, 0.8);
    starColors[i] = color.r;
    starColors[i + 1] = color.g;
    starColors[i + 2] = color.b;
  }

  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starMaterial = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.8
  });

  return new THREE.Points(starGeometry, starMaterial);
}

