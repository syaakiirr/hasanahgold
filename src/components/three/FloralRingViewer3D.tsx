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

interface FloralRingViewer3DProps {
  finish?: GoldFinish;
}

/**
 * Creates a faceted round brilliant-cut gemstone geometry (table, crown, girdle, pavilion)
 * so light refracts and sparkles naturally from every viewing angle.
 */
function createBrilliantGemGeometry(radius: number, facets = 16): THREE.BufferGeometry {
  const tableR = radius * 0.56;
  const crownH = radius * 0.24;
  const girdleH = radius * 0.05;
  const pavH = radius * 0.62;

  const positions: number[] = [];
  const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };

  const tableCenter = new THREE.Vector3(0, crownH + girdleH * 0.5, 0);
  const culet = new THREE.Vector3(0, -pavH - girdleH * 0.5, 0);

  for (let i = 0; i < facets; i++) {
    const a0 = (i / facets) * Math.PI * 2;
    const a1 = ((i + 1) / facets) * Math.PI * 2;

    const t0 = new THREE.Vector3(Math.cos(a0) * tableR, crownH + girdleH * 0.5, Math.sin(a0) * tableR);
    const t1 = new THREE.Vector3(Math.cos(a1) * tableR, crownH + girdleH * 0.5, Math.sin(a1) * tableR);

    const gTop0 = new THREE.Vector3(Math.cos(a0) * radius, girdleH * 0.5, Math.sin(a0) * radius);
    const gTop1 = new THREE.Vector3(Math.cos(a1) * radius, girdleH * 0.5, Math.sin(a1) * radius);

    const gBot0 = new THREE.Vector3(Math.cos(a0) * radius, -girdleH * 0.5, Math.sin(a0) * radius);
    const gBot1 = new THREE.Vector3(Math.cos(a1) * radius, -girdleH * 0.5, Math.sin(a1) * radius);

    // Table facet
    pushTri(tableCenter, t1, t0);

    // Crown bezel facets
    pushTri(t0, t1, gTop1);
    pushTri(t0, gTop1, gTop0);

    // Girdle band
    pushTri(gTop0, gTop1, gBot1);
    pushTri(gTop0, gBot1, gBot0);

    // Pavilion facets to culet
    pushTri(gBot0, gBot1, culet);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a smooth, slightly tapered comfort-fit ring shank around the Y-axis,
 * wider/thicker at the +X crown shoulders and tapering gracefully to the base (-X).
 * Leaves a clean opening at the top (+X) where the floral gallery sits.
 */
function createTaperedBandGeometry(
  innerRadius = 1.02,
  radialSegments = 112,
  profileSegments = 24
): THREE.BufferGeometry {
  const positions: number[] = [];
  const indices: number[] = [];

  // Angle 0 is +X (top of ring after Z-rotation); leave a small seat gap for the floral basket
  const gapAngle = 0.24;
  const startAngle = gapAngle;
  const endAngle = Math.PI * 2 - gapAngle;

  for (let i = 0; i <= radialSegments; i++) {
    const u = i / radialSegments;
    const theta = startAngle + u * (endAngle - startAngle);

    // Taper factor: 1.0 near top shoulders (+X), 0.0 at bottom (-X)
    const topFactor = Math.max(0, Math.cos(theta) * 0.5 + 0.5);
    const halfWidth = 0.105 + 0.045 * Math.pow(topFactor, 1.3);
    const thickness = 0.145 + 0.055 * Math.pow(topFactor, 1.6);

    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    for (let j = 0; j <= profileSegments; j++) {
      const phi = (j / profileSegments) * Math.PI * 2;
      // Comfort-fit D-profile: flatter inner wall, rounded outer dome
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);
      const radialOffset = cosP >= 0 ? cosP * thickness * 0.68 : cosP * thickness * 0.32;
      const r = innerRadius + thickness * 0.32 + radialOffset;
      const y = sinP * halfWidth;

      positions.push(cosT * r, y, sinT * r);
    }
  }

  const stride = profileSegments + 1;
  for (let i = 0; i < radialSegments; i++) {
    for (let j = 0; j < profileSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a single 3D sculpted gold petal cup/frame with an open underside seat
 * and raised petal rim to cradle a petal gemstone.
 */
function createPetalCupGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.11);
  shape.bezierCurveTo(0.14, -0.10, 0.19, 0.02, 0.13, 0.16);
  shape.bezierCurveTo(0.08, 0.25, 0.02, 0.27, 0, 0.27);
  shape.bezierCurveTo(-0.02, 0.27, -0.08, 0.25, -0.13, 0.16);
  shape.bezierCurveTo(-0.19, 0.02, -0.14, -0.10, 0, -0.11);

  const hole = new THREE.Path();
  hole.moveTo(0, -0.06);
  hole.bezierCurveTo(0.08, -0.05, 0.11, 0.02, 0.08, 0.12);
  hole.bezierCurveTo(0.05, 0.18, 0.01, 0.19, 0, 0.19);
  hole.bezierCurveTo(-0.01, 0.19, -0.05, 0.18, -0.08, 0.12);
  hole.bezierCurveTo(-0.11, 0.02, -0.08, -0.05, 0, -0.06);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.018,
    bevelThickness: 0.018,
    curveSegments: 18,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

/**
 * Builds a delicate tapered gold claw prong curving inward over a gemstone girdle.
 */
function createProngGeometry(height: number, baseRadius: number, tipRadius: number): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.008, height * 0.45, 0),
    new THREE.Vector3(0.002, height * 0.85, 0),
    new THREE.Vector3(-0.024, height, 0),
  ]);
  const geo = new THREE.TubeGeometry(curve, 12, baseRadius, 10, false);
  // Taper tip slightly by scaling vertices near the top
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp(y / height, 0, 1);
    const s = THREE.MathUtils.lerp(1, tipRadius / baseRadius, t);
    pos.setX(i, pos.getX(i) * s);
    pos.setZ(i, pos.getZ(i) * s);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export default function FloralRingViewer3D({ finish = '916' }: FloralRingViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const goldMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const accentMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const [webglError, setWebglError] = useState(false);

  // Sync finish changes without rebuilding geometry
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
    camera.position.set(2.35, 2.05, 3.85);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 7.5;
    controls.target.set(0, 0.25, 0);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.7;
    controlsRef.current = controls;

    const pauseAutoRotate = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener('start', pauseAutoRotate);

    // Luxury softbox studio lighting for dark background photography
    const ambient = new THREE.AmbientLight('#ffe5a3', 0.35);
    scene.add(ambient);

    const hemiLight = new THREE.HemisphereLight('#fff5dc', '#c78c24', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff4d6', 3.1);
    keyLight.position.set(3.5, 6.0, 4.5);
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

    const fillLight = new THREE.DirectionalLight('#ffe4ad', 1.4);
    fillLight.position.set(-4.5, 2.8, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.SpotLight('#ffd67a', 8.5, 16, Math.PI / 5, 0.6, 1);
    rimLight.position.set(-2.2, 4.5, -4.2);
    scene.add(rimLight);

    const sparkleLight = new THREE.PointLight('#ffffff', 2.4, 8);
    sparkleLight.position.set(1.2, 3.2, 2.0);
    scene.add(sparkleLight);

    // Soft warm studio floor shadow catcher
    const floorGeo = new THREE.PlaneGeometry(18, 18);
    const floorMat = new THREE.ShadowMaterial({ color: '#4a3520', opacity: 0.18 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.set(0, -1.24, 0);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const goldMat = createGoldMaterial(finish, false);
    goldMatRef.current = goldMat;

    const accentMat = createGoldMaterial(finish, true);
    accentMatRef.current = accentMat;

    const gemMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      metalness: 0.0,
      roughness: 0.015,
      transmission: 0.94,
      ior: 2.417,
      thickness: 0.65,
      dispersion: 0.04,
      envMapIntensity: 2.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
    });

    const ringGroup = new THREE.Group();
    ringGroup.rotation.z = Math.PI / 2; // +X becomes world +Y
    ringGroup.rotation.y = -0.22;
    ringGroup.position.y = 0.02;
    scene.add(ringGroup);

    // 1. Smooth tapered 22K gold band
    const bandGeo = createTaperedBandGeometry(1.02, 112, 24);
    const bandMesh = new THREE.Mesh(bandGeo, goldMat);
    bandMesh.castShadow = true;
    bandMesh.receiveShadow = true;
    ringGroup.add(bandMesh);

    // 2. Floral crown assembly positioned at top of ring (+X in local ringGroup)
    const floralHead = new THREE.Group();
    floralHead.position.set(1.22, 0, 0);
    floralHead.rotation.z = -Math.PI / 2; // Local +Y points straight up in world space
    ringGroup.add(floralHead);

    // Sculpted under-gallery calyx basket
    const basketGeo = new THREE.CylinderGeometry(0.36, 0.17, 0.18, 24, 1, true);
    const basketMesh = new THREE.Mesh(basketGeo, goldMat);
    basketMesh.position.y = 0.04;
    basketMesh.castShadow = true;
    floralHead.add(basketMesh);

    const baseCollarGeo = new THREE.TorusGeometry(0.18, 0.024, 12, 36);
    const baseCollar = new THREE.Mesh(baseCollarGeo, goldMat);
    baseCollar.rotation.x = Math.PI / 2;
    baseCollar.position.y = -0.04;
    floralHead.add(baseCollar);

    // Central raised gallery bezel
    const centerSeatGeo = new THREE.TorusGeometry(0.21, 0.026, 12, 36);
    const centerSeat = new THREE.Mesh(centerSeatGeo, accentMat);
    centerSeat.rotation.x = Math.PI / 2;
    centerSeat.position.y = 0.155;
    floralHead.add(centerSeat);

    // Central brilliant gemstone
    const centerGemGeo = createBrilliantGemGeometry(0.23, 16);
    const centerGem = new THREE.Mesh(centerGemGeo, gemMat);
    centerGem.position.y = 0.245;
    centerGem.castShadow = true;
    floralHead.add(centerGem);

    // 6 delicate claw prongs holding the central gemstone
    const centerProngGeo = createProngGeometry(0.16, 0.022, 0.011);
    const centerProngTipGeo = new THREE.SphereGeometry(0.016, 10, 10);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const prongHolder = new THREE.Group();
      prongHolder.rotation.y = angle;

      const prong = new THREE.Mesh(centerProngGeo, accentMat);
      prong.position.set(0.225, 0.145, 0);
      prong.castShadow = true;
      prongHolder.add(prong);

      const tip = new THREE.Mesh(centerProngTipGeo, accentMat);
      tip.position.set(0.203, 0.305, 0);
      prongHolder.add(tip);

      floralHead.add(prongHolder);
    }

    // 6 individual 3D flower petals (sculpted cup + tilted gemstone + 3 prongs each)
    const petalCount = 6;
    const petalCupGeo = createPetalCupGeometry();
    const petalGemGeo = createBrilliantGemGeometry(0.135, 16);
    const petalProngGeo = createProngGeometry(0.115, 0.016, 0.008);
    const petalTipGeo = new THREE.SphereGeometry(0.012, 8, 8);
    const milgrainGeo = new THREE.SphereGeometry(0.014, 8, 8);
    const strutGeo = new THREE.CylinderGeometry(0.016, 0.022, 0.28, 8);

    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2;
      const petalBranch = new THREE.Group();
      petalBranch.rotation.y = angle;

      // Tilted petal platform blooming outward
      const petalHead = new THREE.Group();
      petalHead.position.set(0.37, 0.115, 0);
      petalHead.rotation.z = -0.26;

      // Sculpted 3D gold petal cup
      const cup = new THREE.Mesh(petalCupGeo, goldMat);
      cup.rotation.y = Math.PI / 2;
      cup.position.set(-0.07, -0.02, 0);
      cup.castShadow = true;
      cup.receiveShadow = true;
      petalHead.add(cup);

      // Faceted petal gemstone
      const pGem = new THREE.Mesh(petalGemGeo, gemMat);
      pGem.position.set(0.01, 0.068, 0);
      pGem.castShadow = true;
      petalHead.add(pGem);

      // 3 delicate prongs gripping each petal gemstone (outer tip + 2 side claws)
      const prongAngles = [0, (Math.PI * 2) / 3, (-Math.PI * 2) / 3];
      for (const pAng of prongAngles) {
        const pWrap = new THREE.Group();
        pWrap.position.set(0.01, 0.01, 0);
        pWrap.rotation.y = pAng;

        const pProng = new THREE.Mesh(petalProngGeo, accentMat);
        pProng.position.set(0.132, 0, 0);
        pProng.castShadow = true;
        pWrap.add(pProng);

        const pTip = new THREE.Mesh(petalTipGeo, accentMat);
        pTip.position.set(0.11, 0.115, 0);
        pWrap.add(pTip);

        petalHead.add(pWrap);
      }

      // Fine milgrain accent bead at outer petal tip
      const tipBead = new THREE.Mesh(milgrainGeo, accentMat);
      tipBead.position.set(0.19, 0.02, 0);
      petalHead.add(tipBead);

      petalBranch.add(petalHead);

      // Under-petal calyx strut connecting petal back to base collar
      const strut = new THREE.Mesh(strutGeo, goldMat);
      strut.position.set(0.27, 0.03, 0);
      strut.rotation.z = -0.82;
      petalBranch.add(strut);

      floralHead.add(petalBranch);
    }

    // 3. Refined floral leaf/scroll detailing on both shoulders
    const shoulderLeafGeo = new THREE.SphereGeometry(0.042, 12, 12);
    shoulderLeafGeo.scale(1.8, 0.65, 0.85);
    for (const side of [-1, 1]) {
      const leaf = new THREE.Mesh(shoulderLeafGeo, accentMat);
      leaf.position.set(0, -0.02, side * 0.44);
      leaf.rotation.x = side * 0.35;
      leaf.castShadow = true;
      floralHead.add(leaf);
    }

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

      // Dispose all geometries & materials created in scene
      ringGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      floorGeo.dispose();
      floorMat.dispose();
      goldMat.dispose();
      accentMat.dispose();
      gemMat.dispose();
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
    cameraRef.current.position.set(2.35, 2.05, 3.85);
    controlsRef.current.target.set(0, 0.25, 0);
    controlsRef.current.update();
  };

  if (webglError) {
    return (
      <div className="necklace-3d-fallback">
        <img src="/images/catalogue/cincin-permata-bunga.jpg" alt="Cincin Permata Bunga emas 916" />
      </div>
    );
  }

  return (
    <div className="necklace-3d-wrap">
      <div
        ref={containerRef}
        className="necklace-3d-canvas"
        role="img"
        aria-label="Model 3D interaktif Cincin Permata Bunga emas 22K dengan putaran 360 darjah"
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
