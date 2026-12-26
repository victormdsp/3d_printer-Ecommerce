import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function ModelViewer({ color }: { color: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  // build the scene once
  useEffect(() => {
    const mount = mountRef.current!;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 2, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x444455, 2));
    const sun = new THREE.DirectionalLight(0xffffff, 1.5);
    sun.position.set(3, 5, 4);
    scene.add(sun);

    // placeholder vase shape until you have real model files
    const points = [[0, -1.5], [0.9, -1.5], [1.2, -0.6], [0.7, 0.6], [1, 1.5]]
      .map(([x, y]) => new THREE.Vector2(x, y));
    const geometry = new THREE.LatheGeometry(points, 64);
    const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6 });
    materialRef.current = material;
    scene.add(new THREE.Mesh(geometry, material));

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;

    const observer = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = mount;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    observer.observe(mount);
    renderer.setAnimationLoop(() => renderer.render(scene, camera));

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  // only repaint when the color changes
  useEffect(() => {
    materialRef.current?.color.set(color);
  }, [color]);

  return <div ref={mountRef} className="viewer" aria-label="3D preview, drag to rotate" />;
}
