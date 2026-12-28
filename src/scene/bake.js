import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Segna un oggetto che si muove o cambia materiale: `bake` non lo tocca. */
export const live = (object) => {
  object.userData.live = true;
  return object;
};

/**
 * Fonde le parti ferme di un gruppo in una mesh per materiale. Il modello è
 * fatto di centinaia di mattoncini: disegnarli uno a uno pesa sui telefoni.
 */
export function bake(group) {
  group.updateMatrixWorld(true);
  const toGroup = group.matrixWorld.clone().invert();
  const batches = new Map();
  const done = [];

  const collect = (object) => {
    if (object !== group && (object.userData.live || !object.visible)) return;
    if (object.geometry && !object.isInstancedMesh) {
      const key = [object.type, object.material.uuid, object.castShadow, object.receiveShadow].join();
      if (!batches.has(key)) batches.set(key, { sample: object, parts: [] });
      const matrix = new THREE.Matrix4().multiplyMatrices(toGroup, object.matrixWorld);
      batches.get(key).parts.push(object.geometry.clone().applyMatrix4(matrix));
      done.push(object);
    }
    [...object.children].forEach(collect);
  };
  collect(group);

  // Un pezzo vivo appeso a uno fermo va conservato: lo si riaggancia al gruppo
  done.forEach((object) => {
    object.children.filter((c) => c.userData.live).forEach((c) => group.attach(c));
  });
  done.forEach((object) => object.removeFromParent());

  batches.forEach(({ sample, parts }) => {
    const merged = new sample.constructor(mergeGeometries(parts), sample.material);
    merged.castShadow = sample.castShadow;
    merged.receiveShadow = sample.receiveShadow;
    group.add(merged);
    parts.forEach((g) => g.dispose());
  });
  return group;
}
