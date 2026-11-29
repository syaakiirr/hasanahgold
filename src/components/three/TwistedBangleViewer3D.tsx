import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  applyGoldFinish,
  createGoldMaterial,
  GOLD_TONE_MAPPING_EXPOSURE,
  type GoldFinish,
} from './goldMaterials';

interface TwistedBangleViewer3DProps {
  finish?: GoldFinish;
}

/**
 * Generates a mathematically seamless closed helical gold strand along a circular bangle.
 * Using an integer `twistTurns` guarantees exact C1 continuity at theta = 0 / 2*PI.
 */
function createTwistedStrandGeometry(
  majorRadius: number,
  orbitRadius: number,
  wireRadius: number,
  strandIndex: number,
  totalStrands: number,
  twistTurns: number,
  tubularSegments = 320
): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const phaseOffset = (strandIndex / totalStrands) * Math.PI * 2;
  const sampleCount = 240;

  for (let i = 0; i < sampleCount; i++) {
    const theta = (i / sampleCount) * Math.PI * 2;
    const phi = twistTurns * theta + phaseOffset;

    const r = majorRadius + Math.cos(phi) * orbitRadius;
    const y = Math.sin(phi) * orbitRadius;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;

    pts.push(new THREE.Vector3(x, y, z));
  }

  const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);
  return new THREE.TubeGeometry(curve, tubularSegments, wireRadius, 14, true);
}

export default function TwistedBangleViewer3D({ finish = '916' }: TwistedBangleViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const goldMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const accentMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const goldMat = goldMatRef.current;
    const accentMat = accentMatRef.current;
    if (!goldMat || !accentMat) return;

    applyGoldFinish(goldMat, finish, false);
    applyGoldFinish(accentMat, finish, true);
  }, [finish]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      rendererRef.current = renderer;
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 640;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = GOLD_TONE_MAPPING_EXPOSURE;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
    camera.position.set(1.85, 1.95, 3.65);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.1;
    controls.maxDistance = 7.2;
    controls.target.set(0, 0.05, 0);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.65;
    controlsRef.current = controls;

    const pauseAutoRotate = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener('start', pauseAutoRotate);

    // Soft studio lighting
    const ambient = new THREE.AmbientLight('#ffe5a3', 0.36);
    scene.add(ambient);

    const hemiLight = new THREE.HemisphereLight('#fff5dc', '#c78c24', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff3d4', 3.1);
    keyLight.position.set(3.4, 5.8, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -2.6;
    keyLight.shadow.camera.right = 2.6;
    keyLight.shadow.camera.top = 2.6;
    keyLight.shadow.camera.bottom = -2.6;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#ffe4ad', 1.45);
    fillLight.position.set(-4.2, 2.4, 3.6);
    scene.add(fillLight);

    const rimLight = new THREE.SpotLight('#ffd67a', 8.5, 16, Math.PI / 5, 0.6, 1);
    rimLight.position.set(-2.0, 4.5, -4.0);
    scene.add(rimLight);

    // Soft warm studio floor shadow catcher
    const floorGeo = new THREE.PlaneGeometry(18, 18);
    const floorMat = new THREE.ShadowMaterial({ color: '#4a3520', opacity: 0.18 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.set(0, -0.78, 0);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const goldMat = createGoldMaterial(finish, false);
    goldMatRef.current = goldMat;

    const accentMat = createGoldMaterial(finish, true);
    accentMatRef.current = accentMat;

    const bangleGroup = new THREE.Group();
    bangleGroup.rotation.x = 0.36;
    bangleGroup.rotation.z = -0.14;
    bangleGroup.position.y = 0.05;
    scene.add(bangleGroup);

    // 1. Three mathematically seamless intertwined 22K gold strands
    const majorRadius = 1.18;
    const orbitRadius = 0.068;
    const wireRadius = 0.055; // < sqrt(3)/2 * orbitRadius (0.0588) for crisp shadow valleys without clipping
    const strandCount = 3;
    const twistTurns = 14;

    for (let i = 0; i < strandCount; i++) {
      const strandGeo = createTwistedStrandGeometry(
        majorRadius,
        orbitRadius,
        wireRadius,
        i,
        strandCount,
        twistTurns,
        320
      );
      const mat = i === 1 ? accentMat : goldMat;
      const strandMesh = new THREE.Mesh(strandGeo, mat);
      strandMesh.castShadow = true;
      strandMesh.receiveShadow = true;
      bangleGroup.add(strandMesh);
    }

    // 2. Refined polished hinge collar & safety clasp sleeve on opposite sides
    const collarGeo = new THREE.TorusGeometry(orbitRadius + wireRadius + 0.008, 0.024, 14, 28);
    for (const angle of [0, Math.PI]) {
      const collar = new THREE.Mesh(collarGeo, accentMat);
      collar.position.set(Math.cos(angle) * majorRadius, 0, Math.sin(angle) * majorRadius);
      collar.rotation.y = -angle;
      collar.castShadow = true;
      bangleGroup.add(collar);
    }

    // Discreet push-clasp button & figure-8 safety latch on front-side collar
    const latchGeo = new THREE.BoxGeometry(0.065, 0.042, 0.09);
    const latch = new THREE.Mesh(latchGeo, accentMat);
    latch.position.set(majorRadius + orbitRadius + wireRadius + 0.012, 0, 0);
    latch.castShadow = true;
    bangleGroup.add(latch);

    let frameId = 0;
    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', pauseAutoRotate);
      controls.dispose();
      bangleGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      floorGeo.dispose();
      floorMat.dispose();
      goldMat.dispose();
      accentMat.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleResetView = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(1.85, 1.95, 3.65);
    controlsRef.current.target.set(0, 0.05, 0);
    controlsRef.current.update();
  };

  if (webglError) {
    return (
      <div className="necklace-3d-fallback">
        <img src="/images/catalogue/bangle-pintal-klasik.jpg" alt="Bangle Pintal Klasik emas 916" />
      </div>
    );
  }

  return (
    <div className="necklace-3d-wrap">
      <div
        ref={containerRef}
        className="necklace-3d-canvas"
        role="img"
        aria-label="Model 3D interaktif Bangle Pintal Klasik emas 22K dengan putaran 360 darjah"
      />
      <div className="necklace-3d-controls">
        <span>SERET UNTUK PUTAR 360° · SKROL UNTUK ZUM</span>
        <button type="button" onClick={handleResetView}>
          Reset sudut
        </button>
      </div>
    </div>
  );
}
