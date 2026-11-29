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

interface HeartPendantViewer3DProps {
  finish?: GoldFinish;
}

/**
 * Generates a symmetrical heart Shape centered roughly around (0, 0)
 * with smooth lobes and a crisp pointed tip at the bottom.
 */
function createHeartShape(scale = 1): THREE.Shape {
  const shape = new THREE.Shape();
  const samples = 80;
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3) * 0.052 * scale;
    const y =
      (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) *
      0.052 *
      scale;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  return shape;
}

/**
 * Builds a heart-shaped Path (used as a cutout hole for the raised outer border frame).
 */
function createHeartPath(scale = 1): THREE.Path {
  const path = new THREE.Path();
  const samples = 80;
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3) * 0.052 * scale;
    const y =
      (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) *
      0.052 *
      scale;
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  return path;
}

/**
 * Builds 3D raised ornamental floral rosette + symmetrical botanical scrollwork
 * for one face of the pendant (placed on both front and back for full 3D detail).
 */
function createFloralReliefFace(
  raisedMat: THREE.Material,
  accentMat: THREE.Material,
  zOffset: number,
  flipZ = false
): THREE.Group {
  const face = new THREE.Group();
  face.position.z = zOffset;
  if (flipZ) face.scale.z = -1;

  // 1. Central 6-petal raised floral rosette
  const petalGeo = new THREE.SphereGeometry(0.068, 12, 12);
  petalGeo.scale(1.55, 0.72, 0.55);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const p = new THREE.Mesh(petalGeo, raisedMat);
    p.position.set(Math.cos(a) * 0.11, Math.sin(a) * 0.11 + 0.05, 0.02);
    p.rotation.z = a;
    p.castShadow = true;
    face.add(p);
  }

  // Central rosette bead + inner filigree ring
  const centerBeadGeo = new THREE.SphereGeometry(0.058, 14, 14);
  centerBeadGeo.scale(1, 1, 0.65);
  const centerBead = new THREE.Mesh(centerBeadGeo, accentMat);
  centerBead.position.set(0, 0.05, 0.032);
  face.add(centerBead);

  const rosetteRingGeo = new THREE.TorusGeometry(0.21, 0.015, 10, 36);
  const rosetteRing = new THREE.Mesh(rosetteRingGeo, accentMat);
  rosetteRing.position.set(0, 0.05, 0.018);
  face.add(rosetteRing);

  // 2. Symmetrical raised S-scrolls & botanical curls in left and right lobes
  const beadGeo = new THREE.SphereGeometry(0.024, 10, 10);
  for (const side of [-1, 1]) {
    // Upper lobe sweeping scroll
    const upperCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.14, 0.24, 0.014),
      new THREE.Vector3(side * 0.32, 0.42, 0.022),
      new THREE.Vector3(side * 0.52, 0.34, 0.024),
      new THREE.Vector3(side * 0.54, 0.12, 0.02),
      new THREE.Vector3(side * 0.38, 0.04, 0.018),
      new THREE.Vector3(side * 0.36, 0.16, 0.022),
    ]);
    const upperGeo = new THREE.TubeGeometry(upperCurve, 28, 0.019, 8, false);
    const upperScroll = new THREE.Mesh(upperGeo, raisedMat);
    upperScroll.castShadow = true;
    face.add(upperScroll);

    // Lower tapering scroll toward heart point
    const lowerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.42, -0.04, 0.018),
      new THREE.Vector3(side * 0.34, -0.26, 0.022),
      new THREE.Vector3(side * 0.14, -0.44, 0.022),
      new THREE.Vector3(side * 0.05, -0.56, 0.016),
    ]);
    const lowerGeo = new THREE.TubeGeometry(lowerCurve, 20, 0.017, 8, false);
    const lowerScroll = new THREE.Mesh(lowerGeo, raisedMat);
    lowerScroll.castShadow = true;
    face.add(lowerScroll);

    // Leaf accent & granulation beads inside scrolls
    const leafGeo = new THREE.SphereGeometry(0.04, 10, 10);
    leafGeo.scale(1.6, 0.65, 0.55);
    const leaf = new THREE.Mesh(leafGeo, accentMat);
    leaf.position.set(side * 0.26, -0.14, 0.02);
    leaf.rotation.z = side * -0.7;
    face.add(leaf);

    const tipBead = new THREE.Mesh(beadGeo, accentMat);
    tipBead.position.set(side * 0.36, 0.16, 0.028);
    face.add(tipBead);

    const topBead = new THREE.Mesh(beadGeo, accentMat);
    topBead.position.set(side * 0.24, 0.34, 0.026);
    face.add(topBead);
  }

  // Bottom filigree teardrop bead near heart point
  const bottomBead = new THREE.Mesh(beadGeo, accentMat);
  bottomBead.position.set(0, -0.38, 0.024);
  face.add(bottomBead);

  return face;
}

/**
 * Builds a separate, detailed 3D teardrop pendant bail + soldered jump ring.
 */
function createPendantBail(goldMat: THREE.Material, accentMat: THREE.Material): THREE.Group {
  const bailGroup = new THREE.Group();

  // Lower soldered jump ring connecting to the heart cleft
  const jumpRingGeo = new THREE.TorusGeometry(0.068, 0.018, 12, 24);
  const jumpRing = new THREE.Mesh(jumpRingGeo, accentMat);
  jumpRing.rotation.y = Math.PI / 2;
  jumpRing.position.set(0, 0, 0);
  jumpRing.castShadow = true;
  bailGroup.add(jumpRing);

  // Main teardrop bail loop (for chain pass-through)
  const bailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.04, 0),
    new THREE.Vector3(0, 0.16, 0.095),
    new THREE.Vector3(0, 0.31, 0.07),
    new THREE.Vector3(0, 0.36, 0),
    new THREE.Vector3(0, 0.31, -0.07),
    new THREE.Vector3(0, 0.16, -0.095),
  ]);
  const bailGeo = new THREE.TubeGeometry(bailCurve, 32, 0.032, 12, true);
  const bailMesh = new THREE.Mesh(bailGeo, goldMat);
  bailMesh.castShadow = true;
  bailGroup.add(bailMesh);

  // Raised fluted center ridge along front of bail
  const ridgeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.08, 0.065),
    new THREE.Vector3(0, 0.20, 0.116),
    new THREE.Vector3(0, 0.32, 0.082),
  ]);
  const ridgeGeo = new THREE.TubeGeometry(ridgeCurve, 14, 0.013, 8, false);
  const ridgeMesh = new THREE.Mesh(ridgeGeo, accentMat);
  bailGroup.add(ridgeMesh);

  // Milgrain collar band at bail base
  const collarGeo = new THREE.TorusGeometry(0.044, 0.012, 10, 20);
  const collar = new THREE.Mesh(collarGeo, accentMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.055, 0);
  bailGroup.add(collar);

  return bailGroup;
}

export default function HeartPendantViewer3D({ finish = '916' }: HeartPendantViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const goldMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const recessedMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const accentMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const goldMat = goldMatRef.current;
    const recessedMat = recessedMatRef.current;
    const accentMat = accentMatRef.current;
    if (!goldMat || !recessedMat || !accentMat) return;

    applyGoldFinish(goldMat, finish, false);
    applyGoldFinish(accentMat, finish, true);

    recessedMat.color.set(finish === 'matte' ? '#c2922c' : '#cf9e36');
    recessedMat.metalness = 0.9;
    recessedMat.roughness = finish === 'matte' ? 0.36 : 0.28;
    recessedMat.clearcoat = 0;
    recessedMat.envMapIntensity = 1.15;
    recessedMat.needsUpdate = true;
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
    camera.position.set(1.15, 0.75, 3.65);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 7.0;
    controls.target.set(0, 0.08, 0);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.65;
    controlsRef.current = controls;

    const pauseAutoRotate = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener('start', pauseAutoRotate);

    // Luxury studio lighting
    const ambient = new THREE.AmbientLight('#ffe5a3', 0.35);
    scene.add(ambient);

    const hemiLight = new THREE.HemisphereLight('#fff5dc', '#c78c24', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff3d4', 3.1);
    keyLight.position.set(3.2, 5.5, 4.4);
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

    const fillLight = new THREE.DirectionalLight('#ffe4ad', 1.4);
    fillLight.position.set(-4.0, 2.2, 3.4);
    scene.add(fillLight);

    const rimLight = new THREE.SpotLight('#ffd67a', 8.5, 16, Math.PI / 5, 0.6, 1);
    rimLight.position.set(-2.0, 4.0, -4.0);
    scene.add(rimLight);

    // Soft warm studio floor shadow catcher
    const floorGeo = new THREE.PlaneGeometry(18, 18);
    const floorMat = new THREE.ShadowMaterial({ color: '#4a3520', opacity: 0.18 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.set(0, -1.12, 0);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const goldMat = createGoldMaterial(finish, false);
    goldMatRef.current = goldMat;

    // Slightly satin-warm gold for recessed engraved background so raised relief pops
    const recessedMat = new THREE.MeshPhysicalMaterial({
      color: finish === 'matte' ? '#c2922c' : '#cf9e36',
      metalness: 0.9,
      roughness: finish === 'matte' ? 0.36 : 0.28,
      clearcoat: 0,
      envMapIntensity: 1.15,
    });
    recessedMatRef.current = recessedMat;

    const accentMat = createGoldMaterial(finish, true);
    accentMatRef.current = accentMat;

    const pendantGroup = new THREE.Group();
    pendantGroup.rotation.y = -0.18;
    scene.add(pendantGroup);

    // 1. Inner recessed heart core plate
    const coreShape = createHeartShape(1.0);
    const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
      depth: 0.10,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
      curveSegments: 48,
    });
    coreGeo.translate(0, 0, -0.05);
    const coreMesh = new THREE.Mesh(coreGeo, recessedMat);
    coreMesh.castShadow = true;
    coreMesh.receiveShadow = true;
    pendantGroup.add(coreMesh);

    // 2. Smooth polished outer border frame (creates real stepped engraved depth on front & back)
    const borderShape = createHeartShape(1.06);
    borderShape.holes.push(createHeartPath(0.84));
    const borderGeo = new THREE.ExtrudeGeometry(borderShape, {
      depth: 0.15,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.022,
      bevelThickness: 0.022,
      curveSegments: 48,
    });
    borderGeo.translate(0, 0, -0.075);
    const borderMesh = new THREE.Mesh(borderGeo, goldMat);
    borderMesh.castShadow = true;
    borderMesh.receiveShadow = true;
    pendantGroup.add(borderMesh);

    // 3. Detailed raised floral & ornamental relief on BOTH front and back faces
    const frontRelief = createFloralReliefFace(goldMat, accentMat, 0.068, false);
    pendantGroup.add(frontRelief);

    const backRelief = createFloralReliefFace(goldMat, accentMat, -0.068, true);
    pendantGroup.add(backRelief);

    // 4. Separate detailed pendant bail at the top cleft of the heart
    const bail = createPendantBail(goldMat, accentMat);
    bail.position.set(0, 0.34, 0);
    pendantGroup.add(bail);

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
      pendantGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      floorGeo.dispose();
      floorMat.dispose();
      goldMat.dispose();
      recessedMat.dispose();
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
    cameraRef.current.position.set(1.15, 0.75, 3.65);
    controlsRef.current.target.set(0, 0.08, 0);
    controlsRef.current.update();
  };

  if (webglError) {
    return (
      <div className="necklace-3d-fallback">
        <img src="/images/catalogue/loket-hati-ukir.jpg" alt="Loket Hati Berukir emas 916" />
      </div>
    );
  }

  return (
    <div className="necklace-3d-wrap">
      <div
        ref={containerRef}
        className="necklace-3d-canvas"
        role="img"
        aria-label="Model 3D interaktif Loket Hati Berukir emas 22K dengan putaran 360 darjah"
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
