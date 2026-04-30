import * as THREE from 'three';
import type { ShaderLesson } from '../lessons/types';

export function createShaderScene(container: HTMLElement, lesson: ShaderLesson) {
  const scene = new THREE.Scene();

  const camera = new THREE.OrthographicCamera(
    -1,
    1,
    1,
    -1,
    0,
    1,
  );

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.replaceChildren(renderer.domElement);

  const uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2() },
    uMouse: { value: new THREE.Vector2() },
    ...lesson.uniforms,
  };

  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    vertexShader: lesson.vertexShader,
    fragmentShader: lesson.fragmentShader,
    uniforms,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    renderer.setSize(width, height, false);
    uniforms.uResolution.value.set(width, height);
  }

  function onPointerMove(event: PointerEvent) {
    const rect = renderer.domElement.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = rect.height - (event.clientY - rect.top);

    uniforms.uMouse.value.set(x, y);
  }

  let frameId = 0;

  function animate(time: number) {
    uniforms.uTime.value = time * 0.001;
    renderer.render(scene, camera);
    frameId = window.requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointerMove);

  resize();
  frameId = window.requestAnimationFrame(animate);

  return function dispose() {
    window.cancelAnimationFrame(frameId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    container.replaceChildren();
  };
}
