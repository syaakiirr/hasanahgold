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

interface KnotStudsViewer3DProps {
  finish?: GoldFinish;
}

/**
 * Generates a closed 3D trefoil knot tube with genuine over-under strand intersections
 * and zero self-clipping. `mirror` flips chirality for a matched left/right pair.
 */
function createKnotGeometry(scale = 0.145, wireRadius = 0.076, mirror = false): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const samples = 120;
  const sign = mirror ? -1 : 1;

  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const x = sign * (Math.sin(t) + 2 * Math.sin(2 * t)) * scale;
    const y = (Math.cos(t) - 2 * Math.cos(2 * t)) * scale;
    const z = -Math.sin(3 * t) * (scale * 0.92);
    pts.push(new THREE.Vector3(x, y, z));
  }

  const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);
  return new THREE.TubeGeometry(curve, 144, wireRadius, 20, true);
}

/**
 * Builds a single 3D butterfly earring backing (central disc + twin curled scroll wings).
 */
function createButterflyBacking(mat: THREE.Material): THREE.Group {
  const backing = new THREE.Group();

  // Central friction plate
  const plateGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.018, 24);
  plateGeo.rotateX(Math.PI / 2);
  const plate = new THREE.Mesh(plateGeo, mat);
  plate.castShadow = true;
  backing.add(plate);

  // Twin curled scroll loops on left and right
  for (const side of [-1, 1]) {
    const wingCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.08, 0, 0),
      new THREE.Vector3(side * 0.16, 0, -0.04),
      new THREE.Vector3(side * 0.19, 0, -0.11),
      new THREE.Vector3(side * 0.12, 0, -0.15),
      new THREE.Vector3(side * 0.06, 0, -0.095),
    ]);
    const wingGeo = new THREE.TubeGeometry(wingCurve, 22, 0.019, 10, false);
    const wing = new THREE.Mesh(wingGeo, mat);
    wing.castShadow = true;
    backing.add(wing);
  }

  return backing;
}

/**
 * Builds one complete Knot Stud Earring (3D intertwined knot + solder cup + notched post + butterfly backing).
 */
function createSingleEarring(
  goldMat: THREE.Material,
  accentMat: THREE.Material,
  mirror: boolean
): THREE.Group {
  const earring = new THREE.Group();

  // Intertwined 3D knot face
  const knotGeo = createKnotGeometry(0.145, 0.076, mirror);
  const knotMesh = new THREE.Mesh(knotGeo, goldMat);
  knotMesh.castShadow = true;
  knotMesh.receiveShadow = true;
  earring.add(knotMesh);

  // Subtle back solder collar where post meets knot
  const collarGeo = new THREE.CylinderGeometry(0.09, 0.065, 0.06, 20);
  collarGeo.rotateX(Math.PI / 2);
  const collar = new THREE.Mesh(collarGeo, accentMat);
  collar.position.set(0, 0, -0.16);
  collar.castShadow = true;
  earring.add(collar);

  // Polished earring post extending backward (-Z) with rounded tip
  const postLen = 0.56;
  const postGeo = new THREE.CylinderGeometry(0.02, 0.02, postLen, 14);
  postGeo.rotateX(Math.PI / 2);
  const post = new THREE.Mesh(postGeo, accentMat);
  post.position.set(0, 0, -0.16 - postLen * 0.5);
  post.castShadow = true;
  earring.add(post);

  const tipGeo = new THREE.SphereGeometry(0.02, 12, 12);
  const tip = new THREE.Mesh(tipGeo, accentMat);
  tip.position.set(0, 0, -0.16 - postLen);
  earring.add(tip);

  // Safety notch groove near post tip
  const notchGeo = new THREE.TorusGeometry(0.022, 0.005, 8, 16);
  const notch = new THREE.Mesh(notchGeo, goldMat);
  notch.position.set(0, 0, -0.58);
  earring.add(notch);

  // Butterfly backing seated along the post
  const backing = createButterflyBacking(accentMat);
  backing.position.set(0, 0, -0.48);
  earring.add(backing);

  return earring;
}

export default function KnotStudsViewer3D({ finish = '916' }: KnotStudsViewer3DProps) {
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
    camera.position.set(0.35, 1.35, 3.65);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 7.0;
    controls.target.set(0, 0.05, -0.1);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.65;
    controlsRef.current = controls;

    const pauseAutoRotate = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener('start', pauseAutoRotate);

    // Softbox studio lighting
    const ambient = new THREE.AmbientLight('#ffe5a3', 0.36);
    scene.add(ambient);

    const hemiLight = new THREE.HemisphereLight('#fff5dc', '#c78c24', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff3d4', 3.1);
    keyLight.position.set(3.2, 5.5, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -2.4;
    keyLight.shadow.camera.right = 2.4;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -2.4;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#ffe4ad', 1.45);
    fillLight.position.set(-4.0, 2.4, 3.6);
    scene.add(fillLight);

    const rimLight = new THREE.SpotLight('#ffd67a', 8.5, 16, Math.PI / 5, 0.6, 1);
    rimLight.position.set(-2.0, 4.2, -4.0);
    scene.add(rimLight);

    // Soft warm studio floor shadow catcher
    const floorGeo = new THREE.PlaneGeometry(18, 18);
    const floorMat = new THREE.ShadowMaterial({ color: '#4a3520', opacity: 0.18 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.set(0, -0.56, 0);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const goldMat = createGoldMaterial(finish, false);
    goldMatRef.current = goldMat;

    const accentMat = createGoldMaterial(finish, true);
    accentMatRef.current = accentMat;

    // Two separate 3D earring objects arranged as a balanced luxury pair
    const pairGroup = new THREE.Group();
    scene.add(pairGroup);

    const leftEarring = createSingleEarring(goldMat, accentMat, false);
    leftEarring.position.set(-0.62, 0.08, 0.14);
    leftEarring.rotation.set(-0.18, 0.28, 0.06);
    pairGroup.add(leftEarring);

    const rightEarring = createSingleEarring(goldMat, accentMat, true);
    rightEarring.position.set(0.62, 0.05, -0.08);
    rightEarring.rotation.set(-0.22, -0.52, -0.05);
    pairGroup.add(rightEarring);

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
      pairGroup.traverse((obj) => {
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
    cameraRef.current.position.set(0.35, 1.35, 3.65);
    controlsRef.current.target.set(0, 0.05, -0.1);
    controlsRef.current.update();
  };

  if (webglError) {
    return (
      <div className="necklace-3d-fallback">
        <img src="/images/catalogue/subang-stud-emas.jpg" alt="Subang Stud Simpul emas 916" />
      </div>
    );
  }

  return (
    <div className="necklace-3d-wrap">
      <div
        ref={containerRef}
        className="necklace-3d-canvas"
        role="img"
        aria-label="Model 3D interaktif sepasang Subang Stud Simpul emas 22K dengan putaran 360 darjah"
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
