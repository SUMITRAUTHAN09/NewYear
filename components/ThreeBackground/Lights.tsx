import * as THREE from 'three';

export function createLights(): {
  ambientLight: THREE.AmbientLight;
  pointLight1: THREE.PointLight;
  pointLight2: THREE.PointLight;
} {
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);

  const pointLight1 = new THREE.PointLight(0xff00ff, 2, 50);
  pointLight1.position.set(10, 10, 10);

  const pointLight2 = new THREE.PointLight(0x00ffff, 2, 50);
  pointLight2.position.set(-10, -10, 10);

  return { ambientLight, pointLight1, pointLight2 };
}

export function animateLights(
  pointLight1: THREE.PointLight,
  pointLight2: THREE.PointLight
): void {
  pointLight1.position.x = Math.sin(Date.now() * 0.001) * 10;
  pointLight2.position.x = Math.cos(Date.now() * 0.001) * 10;
}
