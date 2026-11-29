import type * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

/**
 * Exports a Three.js Object3D / Group to a binary .glb Blob and optionally triggers a download.
 */
export async function exportObjectToGLB(
  object: THREE.Object3D,
  filename?: string
): Promise<Blob> {
  const exporter = new GLTFExporter();
  const result = await exporter.parseAsync(object, { binary: true });

  const buffer =
    result instanceof ArrayBuffer
      ? result
      : new TextEncoder().encode(JSON.stringify(result)).buffer;
  const blob = new Blob([buffer], { type: 'model/gltf-binary' });

  if (filename && typeof document !== 'undefined') {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename.endsWith('.glb') ? filename : `${filename}.glb`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return blob;
}
