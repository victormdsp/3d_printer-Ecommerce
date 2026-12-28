import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export interface IModelViewer {
  color: string;
  modelUrl?: string;
  modelFormat?: 'stl' | 'obj' | 'glb' | 'gltf';
}

export function ModelViewer({ model }: { model: IModelViewer }) {
  const { color, modelUrl, modelFormat } = model;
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

    const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6 });
    materialRef.current = material;

    // every async-loaded object lands here so cleanup can reach it
    const added: THREE.Object3D[] = [];
    let disposed = false;

    const disposeObject = (obj: THREE.Object3D) => {
      obj.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
      });
    };

    const addModel = (obj: THREE.Object3D) => {
      if (disposed) {
        disposeObject(obj);
        return;
      }
      scene.add(obj);
      added.push(obj);
    };

    const normalizeGeometry = (geometry: THREE.BufferGeometry) => {
      geometry.center();
      geometry.computeBoundingBox();
      const size = new THREE.Vector3();
      geometry.boundingBox!.getSize(size);
      const longest = Math.max(size.x, size.y, size.z);
      if (longest > 0) geometry.scale(3 / longest, 3 / longest, 3 / longest);
    };

    let placeholderGeometry: THREE.LatheGeometry | null = null;
    if (!modelUrl) {
      // placeholder vase shape until you have real model files
      const points = [[0, -1.5], [0.9, -1.5], [1.2, -0.6], [0.7, 0.6], [1, 1.5]]
        .map(([x, y]) => new THREE.Vector2(x, y));
      placeholderGeometry = new THREE.LatheGeometry(points, 64);
      scene.add(new THREE.Mesh(placeholderGeometry, material));
    } else if (modelFormat === 'obj') {
      new OBJLoader().load(modelUrl, (root) => {
        root.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.isMesh) mesh.material = material;
        });
        addModel(root);
      });
    } else if (modelFormat === 'glb' || modelFormat === 'gltf') {
      new GLTFLoader().load(modelUrl, (gltf) => {
        gltf.scene.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.isMesh) mesh.material = material;
        });
        addModel(gltf.scene);
      });
    } else {
      new STLLoader().load(modelUrl, (geometry) => {
        normalizeGeometry(geometry);
        addModel(new THREE.Mesh(geometry, material));
      });
    }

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
      disposed = true;
      renderer.setAnimationLoop(null);
      observer.disconnect();
      controls.dispose();
      for (const obj of added) {
        scene.remove(obj);
        disposeObject(obj);
      }
      placeholderGeometry?.dispose();
      material.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [modelUrl, modelFormat]);

  // only repaint when the color changes
  useEffect(() => {
    materialRef.current?.color.set(color);
  }, [color]);

  return <div ref={mountRef} className="viewer" aria-label="3D preview, drag to rotate" />;
}
