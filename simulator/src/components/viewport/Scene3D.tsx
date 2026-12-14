import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CoordinateConfig, SimulationState } from '../../types/physics';
import { projectToFrame } from '../../utils/vectorFrame';

interface Scene3DProps {
  state: SimulationState;
  coords: CoordinateConfig;
}

const DEG = Math.PI / 180;

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => m.dispose());
    } else if (mat) {
      mat.dispose();
    }
  });
}

export const Scene3D: React.FC<Scene3DProps> = ({ state, coords }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const orbitRef = useRef({
    theta: 0.45,
    phi: 0.32,
    radius: 14,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    dynamicGroup: THREE.Group;
    axesGroup: THREE.Group;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(100, container.clientWidth);
    const height = Math.max(100, container.clientHeight);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true,
      });
    } catch (err) {
      setWebglError(err instanceof Error ? err.message : 'WebGL is unavailable in this browser.');
      return;
    }

    setWebglError(null);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor('#FAF9F6');
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.id = 'motions-viewport-canvas';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#FAF9F6', 28, 75);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 300);

    const hemi = new THREE.HemisphereLight('#ffffff', '#e2e8f0', 0.9);
    const dir = new THREE.DirectionalLight('#ffffff', 0.95);
    dir.position.set(10, 18, 12);
    dir.castShadow = true;
    dir.shadow.mapSize.width = 1024;
    dir.shadow.mapSize.height = 1024;
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 60;
    dir.shadow.camera.left = -16;
    dir.shadow.camera.right = 16;
    dir.shadow.camera.top = 16;
    dir.shadow.camera.bottom = -16;
    scene.add(hemi, dir);

    const floorGeo = new THREE.PlaneGeometry(60, 60);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.12 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(40, 40, '#cbd5e1', '#e8e5dd');
    grid.position.y = -0.01;
    scene.add(grid);

    const axesGroup = new THREE.Group();
    axesGroup.position.set(-5, 0.05, -4);
    const axesHelper = new THREE.AxesHelper(1.8);
    axesGroup.add(axesHelper);
    scene.add(axesGroup);

    const dynamicGroup = new THREE.Group();
    scene.add(dynamicGroup);

    sceneRef.current = { renderer, scene, camera, dynamicGroup, axesGroup };

    const updateCamera = () => {
      const o = orbitRef.current;
      camera.position.set(
        o.radius * Math.sin(o.theta) * Math.cos(o.phi),
        Math.max(1, o.radius * Math.sin(o.phi) + 2),
        o.radius * Math.cos(o.theta) * Math.cos(o.phi)
      );
      camera.lookAt(0, 2, 0);
      renderer.render(scene, camera);
    };
    updateCamera();

    const onDown = (e: PointerEvent) => {
      orbitRef.current.dragging = true;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!orbitRef.current.dragging) return;
      orbitRef.current.theta -= (e.clientX - orbitRef.current.lastX) * 0.008;
      orbitRef.current.phi = Math.max(
        -0.15,
        Math.min(1.3, orbitRef.current.phi + (e.clientY - orbitRef.current.lastY) * 0.008)
      );
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      updateCamera();
    };
    const onUp = () => {
      orbitRef.current.dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      orbitRef.current.radius = Math.max(5, Math.min(45, orbitRef.current.radius + e.deltaY * 0.015));
      updateCamera();
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('wheel', onWheel, { passive: false });

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(100, container.clientWidth);
      const h = Math.max(100, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    ro.observe(container);

    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('wheel', onWheel);
      ro.disconnect();
      disposeObject3D(scene);
      renderer.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx) return;
    const { dynamicGroup, axesGroup, renderer, scene, camera } = ctx;

    axesGroup.rotation.z = coords.rotationDeg * DEG;

    while (dynamicGroup.children.length > 0) {
      const child = dynamicGroup.children[0];
      disposeObject3D(child);
      dynamicGroup.remove(child);
    }

    const maxCoord = Math.max(
      4,
      ...state.bodies3D.map((b) => Math.max(Math.abs(b.x), Math.abs(b.y)))
    );
    const norm = maxCoord > 12 ? 9 / maxCoord : 1;

    for (const b of state.bodies3D) {
      let geo: THREE.BufferGeometry;
      if (b.shape === 'sphere') {
        geo = new THREE.SphereGeometry(Math.max(0.25, (b.radius ?? 0.4) * norm), 28, 28);
      } else if (b.shape === 'cylinder') {
        geo = new THREE.CylinderGeometry(
          (b.radius ?? 0.4) * norm,
          (b.radius ?? 0.4) * norm,
          (b.h ?? 1.0) * norm,
          28
        );
      } else if (b.shape === 'loop') {
        geo = new THREE.TorusGeometry((b.radius ?? 4) * norm, 0.12, 16, 64);
      } else {
        geo = new THREE.BoxGeometry(
          Math.max(0.2, (b.w ?? 1) * norm),
          Math.max(0.15, (b.h ?? 1) * norm),
          Math.max(0.2, (b.d ?? 1) * norm)
        );
      }
      const mat = new THREE.MeshStandardMaterial({
        color: b.color,
        roughness: 0.42,
        metalness: 0.06,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(b.x * norm, b.y * norm, (b.z ?? 0) * norm);
      if (b.rotationZ) mesh.rotation.z = b.rotationZ;
      mesh.castShadow = b.shape !== 'ground';
      mesh.receiveShadow = true;
      dynamicGroup.add(mesh);
    }

    let maxComp = 1e-3;
    for (const f of state.forces) {
      const p = projectToFrame(f.fx, f.fy, coords);
      maxComp = Math.max(maxComp, Math.abs(p.c1), Math.abs(p.c2));
    }
    const addComponentArrows = (
      vx: number,
      vy: number,
      ox: number,
      oy: number,
      oz: number,
      scale: number,
      color: string
    ) => {
      const p = projectToFrame(vx, vy, coords);
      for (const comp of [p.vec1, p.vec2]) {
        const len = Math.hypot(comp.x, comp.y) * scale;
        if (len < 0.15) continue;
        const dir = new THREE.Vector3(comp.x, comp.y, 0).normalize();
        const arrow = new THREE.ArrowHelper(
          dir,
          new THREE.Vector3(ox, oy, oz),
          len,
          color,
          0.3,
          0.18
        );
        dynamicGroup.add(arrow);
      }
    };

    for (const f of state.forces) {
      const p = projectToFrame(f.fx, f.fy, coords);
      const peak = Math.max(Math.abs(p.c1), Math.abs(p.c2));
      if (peak < 1e-4) continue;
      const ox = (f.origin?.x ?? state.bodyPos.x) * norm;
      const oy = (f.origin?.y ?? state.bodyPos.y) * norm;
      const scale = Math.max(0.9, (peak / maxComp) * 2.6) / peak;
      addComponentArrows(f.fx, f.fy, ox, oy, 0.55, scale, f.color);
    }

    const vProj = projectToFrame(state.bodyVel.x, state.bodyVel.y, coords);
    const vPeak = Math.max(Math.abs(vProj.c1), Math.abs(vProj.c2));
    if (vPeak > 0.05) {
      addComponentArrows(
        state.bodyVel.x,
        state.bodyVel.y,
        state.bodyPos.x * norm,
        state.bodyPos.y * norm,
        0.75,
        Math.min(2.2, Math.max(0.8, vPeak * 0.15)) / vPeak,
        '#0d9488'
      );
    }

    const aProj = projectToFrame(state.bodyAcc.x, state.bodyAcc.y, coords);
    const aPeak = Math.max(Math.abs(aProj.c1), Math.abs(aProj.c2));
    if (aPeak > 0.05) {
      addComponentArrows(
        state.bodyAcc.x,
        state.bodyAcc.y,
        state.bodyPos.x * norm,
        state.bodyPos.y * norm,
        0.9,
        Math.min(1.8, Math.max(0.7, aPeak * 0.15)) / aPeak,
        '#9333ea'
      );
    }

    renderer.render(scene, camera);
  }, [state, coords]);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#FAF9F6] p-6">
        <div className="max-w-sm bg-white border border-slate-200 rounded-2xl p-5 text-center space-y-2 shadow-xs">
          <div className="text-xs font-semibold text-slate-800">3D Viewport Unavailable</div>
          <p className="text-[11px] text-slate-500">{webglError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs border border-slate-200 rounded-xl px-3 py-1.5 text-[11px] text-slate-500 pointer-events-none shadow-2xs">
        3D Studio · Drag to orbit · Scroll to zoom
      </div>
    </div>
  );
};
