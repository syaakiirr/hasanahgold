import * as THREE from 'three';

export type GoldFinish = '916' | 'two-tone' | 'matte';

/**
 * Canonical PBR parameters for genuine physical 22K (916) yellow gold,
 * avoiding excessive yellow/orange saturation and dielectric clearcoat
 * that can make metal look like painted plastic.
 */
export const GOLD_TONE_MAPPING_EXPOSURE = 1.25;

export interface GoldMaterialPreset {
  color: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  envMapIntensity: number;
  reflectivity: number;
}

export function getGoldMaterialPreset(finish: GoldFinish, isAccent = false): GoldMaterialPreset {
  if (finish === 'matte') {
    return {
      color: isAccent ? '#cfa236' : '#d8ab3e',
      metalness: isAccent ? 0.92 : 0.94,
      roughness: 0.28,
      clearcoat: 0,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.25,
      reflectivity: 0.9,
    };
  }

  if (finish === 'two-tone' && isAccent) {
    return {
      color: '#ece8df',
      metalness: 0.98,
      roughness: 0.1,
      clearcoat: 0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.45,
      reflectivity: 0.95,
    };
  }

  // Default polished 22K (916) gold
  return {
    color: '#e5b94c',
    metalness: 0.98,
    roughness: 0.12,
    clearcoat: 0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.45,
    reflectivity: 0.95,
  };
}

export function createGoldMaterial(
  finish: GoldFinish,
  isAccent = false,
  overrides: Partial<THREE.MeshPhysicalMaterialParameters> = {}
): THREE.MeshPhysicalMaterial {
  const preset = getGoldMaterialPreset(finish, isAccent);
  return new THREE.MeshPhysicalMaterial({
    color: preset.color,
    metalness: preset.metalness,
    roughness: preset.roughness,
    clearcoat: preset.clearcoat,
    clearcoatRoughness: preset.clearcoatRoughness,
    envMapIntensity: preset.envMapIntensity,
    reflectivity: preset.reflectivity,
    emissive: new THREE.Color('#000000'),
    emissiveIntensity: 0,
    ...overrides,
  });
}

export function applyGoldFinish(
  mat: THREE.MeshPhysicalMaterial,
  finish: GoldFinish,
  isAccent = false
): void {
  const preset = getGoldMaterialPreset(finish, isAccent);
  mat.color.set(preset.color);
  mat.metalness = preset.metalness;
  mat.roughness = preset.roughness;
  mat.clearcoat = preset.clearcoat;
  mat.clearcoatRoughness = preset.clearcoatRoughness;
  mat.envMapIntensity = preset.envMapIntensity;
  mat.reflectivity = preset.reflectivity;
  mat.emissive.set('#000000');
  mat.emissiveIntensity = 0;
  mat.needsUpdate = true;
}
