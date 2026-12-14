import * as THREE from 'three';
import type { ShaderSceneOptions } from './shaderSceneOptions';

export function createShaderScene(container: HTMLElement, options: ShaderSceneOptions) {
  const scene = new THREE.Scene();
  const sceneConfig = {
    geometry: 'plane',
    camera: 'orthographic',
    rotate: false,
    ...options.scene,
  };

  const camera =
    sceneConfig.camera === 'perspective'
      ? new THREE.PerspectiveCamera(45, 1, 0.1, 100)
      : new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  if (camera instanceof THREE.PerspectiveCamera) {
    camera.position.z = 3;
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.replaceChildren(renderer.domElement);

  const uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2() },
    uMouse: { value: new THREE.Vector2() },
    ...options.uniforms,
  };

  const geometry =
    sceneConfig.geometry === 'box'
      ? new THREE.BoxGeometry(1.25, 1.25, 1.25)
      : new THREE.PlaneGeometry(2, 2);

  const material = new THREE.ShaderMaterial({
    vertexShader: options.vertexShader,
    fragmentShader: options.fragmentShader,
    uniforms,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    renderer.setSize(width, height, false);
    uniforms.uResolution.value.set(width, height);

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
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

    if (sceneConfig.rotate) {
      mesh.rotation.x = time * 0.0004;
      mesh.rotation.y = time * 0.0007;
    }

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
