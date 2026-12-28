import * as THREE from 'three';
import { WALK, pointAt } from './layout.js';

/* Misure di una persona alta 1,3 unità, circa sette teste e mezza */
const THIGH = 0.32;
const SHIN = 0.33;
const TORSO = 0.42;
const UPPER_ARM = 0.23;
const FOREARM = 0.22;
const STRIDE = 1.15; // strada percorsa in un ciclo completo di due passi

/** Angoli delle articolazioni: positivi in avanti per anche e spalle, in flessione per ginocchia e gomiti. */
const pose = (hips, knees, shoulders, elbows, lean = 0) => ({ hips, knees, shoulders, elbows, lean });

const POSES = {
  // In attesa, con il telefono in mano
  idle: () => pose([0.03, -0.03], [0.03, 0.03], [0.05, 0.42], [0.12, 1.75], 0.02),
  walk: (phase) => {
    const swing = [Math.sin(phase), -Math.sin(phase)];
    const lift = [Math.cos(phase), -Math.cos(phase)]; // la gamba che avanza si piega
    return pose(
      swing.map((v) => v * 0.5 + 0.05),
      lift.map((v) => 0.1 + Math.max(v, 0) * 0.85),
      swing.map((v) => -v * 0.45),
      swing.map((v) => 0.4 - v * 0.2),
      0.07
    );
  },
  // Alla pressa: una mano tiene, l'altra avvita
  repair: (clock) => {
    const turn = Math.sin(clock * 9);
    return pose([0.1, -0.12], [0.12, 0.06], [1.25, 1.45 + turn * 0.12], [0.45, 0.35 + turn * 0.3], 0.14);
  },
};

/**
 * Il tecnico è una sagoma, come le figure in scala dei plastici: forme tonde,
 * un solo colore senza ombreggiatura, niente contorni.
 */
export function createTechnician({ parent, material }) {
  const root = new THREE.Group();
  parent.add(root);

  const joint = (to, x, y) => {
    const g = new THREE.Group();
    g.position.set(x, y, 0);
    to.add(g);
    return g;
  };
  const shape = (to, geometry, x, y, z = 0) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    to.add(m);
    return m;
  };
  /** Segmento di arto che pende dall'articolazione. */
  const limb = (to, length, radius) => shape(to, new THREE.CapsuleGeometry(radius, length, 6, 14), 0, -length / 2);

  const pelvis = joint(root, 0, THIGH + SHIN);
  const chest = joint(pelvis, 0, 0);
  const trunk = shape(chest, new THREE.CapsuleGeometry(0.105, TORSO - 0.17, 8, 18), 0, TORSO / 2);
  trunk.scale.set(1.22, 1, 0.8);
  shape(chest, new THREE.CapsuleGeometry(0.062, 0.2, 6, 14), 0, TORSO - 0.055).rotation.z = Math.PI / 2; // spalle
  shape(chest, new THREE.CapsuleGeometry(0.04, 0.07, 4, 12), 0, TORSO + 0.045); // collo
  shape(chest, new THREE.SphereGeometry(0.092, 22, 18), 0, TORSO + 0.165, 0.012).scale.y = 1.16;

  const legs = [-0.068, 0.068].map((x) => {
    const hip = joint(pelvis, x, 0);
    limb(hip, THIGH, 0.066);
    const knee = joint(hip, 0, -THIGH);
    limb(knee, SHIN - 0.03, 0.048);
    const foot = shape(knee, new THREE.CapsuleGeometry(0.036, 0.1, 4, 12), 0, -SHIN + 0.036, 0.05);
    foot.rotation.x = Math.PI / 2;
    return { hip, knee };
  });
  const arms = [-0.172, 0.172].map((x) => {
    const shoulder = joint(chest, x, TORSO - 0.06);
    limb(shoulder, UPPER_ARM, 0.043);
    const elbow = joint(shoulder, 0, -UPPER_ARM);
    limb(elbow, FOREARM, 0.035);
    shape(elbow, new THREE.SphereGeometry(0.043, 14, 12), 0, -FOREARM - 0.015);
    return { shoulder, elbow };
  });

  const now = POSES.idle();
  let heading = -0.7;

  const update = ({ d, state }, clock, dt) => {
    const [x, z] = pointAt(WALK, d);
    const walking = state === 'back' || (state === 'going' && d < WALK.length);
    const goal = walking ? POSES.walk((d / STRIDE) * Math.PI * 2) : state === 'idle' ? POSES.idle() : POSES.repair(clock);

    // Si passa da una posa all'altra con un movimento, non con uno scatto
    const ease = 1 - Math.exp(-(walking ? 22 : 9) * dt);
    ['hips', 'knees', 'shoulders', 'elbows'].forEach((k) => {
      now[k] = now[k].map((v, i) => v + (goal[k][i] - v) * ease);
    });
    now.lean += (goal.lean - now.lean) * ease;

    let facing = -0.7; // fermo, di profilo verso l'app: così il braccio col telefono si legge
    if (walking) {
      const [ax, az] = pointAt(WALK, d + (state === 'back' ? -0.12 : 0.12));
      facing = ax === x && az === z ? heading : Math.atan2(ax - x, az - z);
    } else if (state !== 'idle') facing = Math.PI; // verso la colonna della pressa
    const gap = Math.atan2(Math.sin(facing - heading), Math.cos(facing - heading));
    heading += gap * (1 - Math.exp(-9 * dt));

    root.position.set(x, 0, z);
    root.rotation.y = heading;
    chest.rotation.x = now.lean;
    legs.forEach(({ hip, knee }, i) => {
      hip.rotation.x = -now.hips[i];
      knee.rotation.x = now.knees[i];
    });
    arms.forEach(({ shoulder, elbow }, i) => {
      shoulder.rotation.x = -now.shoulders[i];
      shoulder.rotation.z = i ? 0.07 : -0.07;
      elbow.rotation.x = -now.elbows[i];
    });
    // Il bacino sta all'altezza che fa toccare terra al piede più basso
    pelvis.position.y = Math.max(
      ...now.hips.map((h, i) => Math.cos(h) * THIGH + Math.cos(h - now.knees[i]) * SHIN)
    );
  };

  update({ d: 0, state: 'idle' }, 0, 1);
  return { root, update };
}
