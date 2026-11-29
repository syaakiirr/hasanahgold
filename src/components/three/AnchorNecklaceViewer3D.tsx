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

interface AnchorNecklaceViewer3DProps {
  finish?: GoldFinish;
}

/**
 * Creates a single oval anchor-chain link loop lying in the XY plane
 * with its long axis along X (tangent direction when instanced).
 */
function createAnchorLinkGeometry(halfLen: number, halfWidth: number, wireRadius: number): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const segs = 28;
  for (let i = 0; i < segs; i++) {
    const t = (i / segs) * Math.PI * 2;
    // Slightly squared-oval stadium curve for classic marine/anchor link silhouette
    const cosT = Math.cos(t);
    const sinT = Math.sin(t);
    const x = Math.sign(cosT) * Math.pow(Math.abs(cosT), 0.85) * halfLen;
    const y = Math.sign(sinT) * Math.pow(Math.abs(sinT), 0.9) * halfWidth;
    pts.push(new THREE.Vector3(x, y, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.25);
  return new THREE.TubeGeometry(curve, 32, wireRadius, 10, true);
}

/**
 * Creates a detailed 3D lobster-claw clasp assembly oriented along +X.
 */
function createLobsterClasp(goldMat: THREE.Material, accentMat: THREE.Material): THREE.Group {
  const clasp = new THREE.Group();

  // Main teardrop clasp body
  const bodyCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.085, 0, 0),
    new THREE.Vector3(-0.045, 0.036, 0),
    new THREE.Vector3(0.025, 0.042, 0),
    new THREE.Vector3(0.075, 0.018, 0),
    new THREE.Vector3(0.075, -0.022, 0),
    new THREE.Vector3(0.02, -0.038, 0),
    new THREE.Vector3(-0.055, -0.024, 0),
  ]);
  const bodyGeo = new THREE.TubeGeometry(bodyCurve, 28, 0.0145, 10, true);
  const bodyMesh = new THREE.Mesh(bodyGeo, accentMat);
  bodyMesh.castShadow = true;
  clasp.add(bodyMesh);

  // Trigger thumb lever on top edge
  const leverCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.025, 0.038, 0),
    new THREE.Vector3(-0.042, 0.064, 0),
    new THREE.Vector3(-0.02, 0.072, 0),
  ]);
  const leverGeo = new THREE.TubeGeometry(leverCurve, 10, 0.0085, 8, false);
  const leverMesh = new THREE.Mesh(leverGeo, goldMat);
  leverMesh.castShadow = true;
  clasp.add(leverMesh);

  // Rear eyelet loop for jump ring
  const eyeletGeo = new THREE.TorusGeometry(0.021, 0.007, 10, 20);
  const eyelet = new THREE.Mesh(eyeletGeo, accentMat);
  eyelet.position.set(-0.1, 0, 0);
  eyelet.rotation.x = Math.PI / 2;
  clasp.add(eyelet);

  // Front catch ring
  const catchGeo = new THREE.TorusGeometry(0.028, 0.0075, 10, 24);
  const catchRing = new THREE.Mesh(catchGeo, accentMat);
  catchRing.position.set(0.095, 0, 0);
  clasp.add(catchRing);

  return clasp;
}

export default function AnchorNecklaceViewer3D({ finish = '916' }: AnchorNecklaceViewer3DProps) {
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

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0.25, 2.45, 3.85);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 7.5;
    controls.target.set(0, 0.15, 0.05);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.65;
    controlsRef.current = controls;

    const pauseAutoRotate = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener('start', pauseAutoRotate);

    // Soft studio lighting
    const ambient = new THREE.AmbientLight('#ffe5a3', 0.38);
    scene.add(ambient);

    const hemiLight = new THREE.HemisphereLight('#fff5dc', '#c78c24', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff3d4', 3.0);
    keyLight.position.set(3.2, 5.8, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3;
    keyLight.shadow.camera.right = 3;
    keyLight.shadow.camera.top = 3;
    keyLight.shadow.camera.bottom = -3;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#ffe4ad', 1.4);
    fillLight.position.set(-4.0, 2.5, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.SpotLight('#ffd67a', 8.0, 16, Math.PI / 5, 0.6, 1);
    rimLight.position.set(-1.8, 4.5, -4.0);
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

    const necklaceGroup = new THREE.Group();
    // Gently tilt necklace presentation toward the camera, lifted safely above shadow plane
    necklaceGroup.rotation.x = 0.22;
    necklaceGroup.position.y = 0.36;
    scene.add(necklaceGroup);

    // Natural teardrop necklace curve (leaves small opening at top-back for clasp)
    const curvePts: THREE.Vector3[] = [];
    const pathSamples = 48;
    const gap = 0.16;
    for (let i = 0; i <= pathSamples; i++) {
      const t = gap + (i / pathSamples) * (Math.PI * 2 - gap * 2);
      // t = 0 is back/top (-Z), t = PI is front/bottom (+Z)
      const x = Math.sin(t) * (1.08 + 0.14 * Math.sin(t * 0.5));
      const z = -Math.cos(t) * 1.24 + 0.12 * Math.cos(2 * t);
      // Natural gentle drape dipping slightly at the front (+Z)
      const y = Math.cos(t) * 0.28 - 0.12 * Math.sin(t * 0.5) * Math.sin(t * 0.5);
      curvePts.push(new THREE.Vector3(x, y, z));
    }
    const chainCurve = new THREE.CatmullRomCurve3(curvePts, false, 'catmullrom', 0.4);
    const totalLen = chainCurve.getLength();

    // Fine anchor link dimensions (interlocked at 90° alternating roll)
    const halfLen = 0.048;
    const halfWidth = 0.027;
    const wireRadius = 0.0072;
    const linkStep = 0.068;
    const linkCount = Math.floor(totalLen / linkStep);

    const linkGeo = createAnchorLinkGeometry(halfLen, halfWidth, wireRadius);
    const barGeo = new THREE.CylinderGeometry(wireRadius * 0.85, wireRadius * 0.85, halfWidth * 1.92, 8);

    const linkInstances = new THREE.InstancedMesh(linkGeo, goldMat, linkCount);
    linkInstances.castShadow = true;
    linkInstances.receiveShadow = true;

    const barInstances = new THREE.InstancedMesh(barGeo, accentMat, linkCount);
    barInstances.castShadow = true;

    const dummy = new THREE.Object3D();
    const xAxis = new THREE.Vector3(1, 0, 0);
    const tangent = new THREE.Vector3();
    const alignQuat = new THREE.Quaternion();
    const rollQuat = new THREE.Quaternion();

    for (let i = 0; i < linkCount; i++) {
      const u = (i + 0.5) / linkCount;
      const pos = chainCurve.getPointAt(u);
      chainCurve.getTangentAt(u, tangent).normalize();

      alignQuat.setFromUnitVectors(xAxis, tangent);
      // Alternate 90° twist so consecutive anchor links physically interlock
      const rollAngle = (i % 2 === 0 ? 0.18 : Math.PI / 2 + 0.18);
      rollQuat.setFromAxisAngle(tangent, rollAngle);

      dummy.position.copy(pos);
      dummy.quaternion.copy(rollQuat).multiply(alignQuat);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();

      linkInstances.setMatrixAt(i, dummy.matrix);
      barInstances.setMatrixAt(i, dummy.matrix);
    }

    linkInstances.instanceMatrix.needsUpdate = true;
    barInstances.instanceMatrix.needsUpdate = true;
    necklaceGroup.add(linkInstances);
    necklaceGroup.add(barInstances);

    // Clasp assembly bridging the top-back gap
    const startPt = chainCurve.getPointAt(0);
    const endPt = chainCurve.getPointAt(1);
    const midClasp = startPt.clone().add(endPt).multiplyScalar(0.5);
    const claspDir = endPt.clone().sub(startPt).normalize();

    const clasp = createLobsterClasp(goldMat, accentMat);
    clasp.position.copy(midClasp);
    clasp.quaternion.setFromUnitVectors(xAxis, claspDir);
    clasp.scale.setScalar(1.05);
    necklaceGroup.add(clasp);

    // Small hallmark tag near the clasp
    const tagGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.008, 20);
    const tagMesh = new THREE.Mesh(tagGeo, accentMat);
    tagMesh.position.copy(endPt).add(new THREE.Vector3(0.04, -0.02, -0.02));
    tagMesh.rotation.z = 0.4;
    tagMesh.castShadow = true;
    necklaceGroup.add(tagMesh);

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
      necklaceGroup.traverse((obj) => {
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
    cameraRef.current.position.set(0.25, 2.45, 3.85);
    controlsRef.current.target.set(0, 0.15, 0.05);
    controlsRef.current.update();
  };

  if (webglError) {
    return (
      <div className="necklace-3d-fallback">
        <img src="/images/catalogue/rantai-sauh-halus.jpg" alt="Rantai Sauh Halus emas 916" />
      </div>
    );
  }

  return (
    <div className="necklace-3d-wrap">
      <div
        ref={containerRef}
        className="necklace-3d-canvas"
        role="img"
        aria-label="Model 3D interaktif Rantai Sauh Halus emas 22K dengan putaran 360 darjah"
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
