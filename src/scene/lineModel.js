import * as THREE from 'three';
import { bake, live } from './bake.js';
import {
  BELT_Y, BIN_AT, PALLET_Y, PER_PALLET, PIECE, RACK_AT, RACK_LEVELS, ROBOT_AT, STATIONS, palletSlot,
} from './line.js';

const SHOULDER_Y = 0.78;
const ARM = 1.38; // lunghezza di ciascuno dei due bracci
const WRIST = 0.62; // dal polso alla punta della pinza
const SLAT = 0.4;
const COLD = 60;
const HOT = 84;

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (k) => k * k * (3 - 2 * k);

/**
 * Aspetto della linea. Non decide nulla: a ogni frame legge lo stato di
 * `line.js` e mette le mesh dove devono stare.
 */
export function createLineModel({ parent, kit, mat }) {
  const { block, plain, outlined, mesh } = kit;
  const sub = (at = [0, 0, 0], to = parent) => {
    const g = new THREE.Group();
    g.position.set(...at);
    to.add(g);
    return g;
  };

  /* ---------- Nastro e alimentatore ---------- */
  const start = -2.75;
  const end = 1.55;
  const length = end - start;
  const middle = (end + start) / 2;
  block(parent, [1.3, 0.5, length], [0, 0, middle]);
  plain(parent, [0.92, 0.02, length], [0, 0.505, middle], mat.inset);
  const slats = Array.from({ length: Math.floor(length / SLAT) }, () => live(plain(parent, [0.92, 0.006, 0.03], [0, 0.526, 0], mat.slat)));
  block(parent, [1.5, 1.35, 1], [0, 0, -3.2]);
  plain(parent, [0.8, 0.56, 0.02], [0, 0.54, -2.69], mat.inset);
  [-0.4, 0, 0.4].forEach((x) => plain(parent, [0.24, 0.05, 0.6], [x, 1.35, -3.2], mat.track));

  /* ---------- Pressa ---------- */
  const pressZ = STATIONS[1];
  const heat = new THREE.MeshLambertMaterial(); // si arrossa con la temperatura
  [-0.82, 0.82].forEach((x) => block(parent, [0.26, 2.05, 0.8], [x, 0.5, pressZ]));
  block(parent, [1.96, 0.5, 1.05], [0, 2.55, pressZ]);
  plain(parent, [0.5, 0.22, 0.02], [-0.5, 2.69, pressZ + 0.53], mat.packet);
  const ram = live(sub([0, 0, pressZ]));
  block(ram, [0.72, 0.34, 0.6], [0, 0, 0], heat);
  block(ram, [0.26, 1.3, 0.26], [0, 0.34, 0]);

  // Colonna luminosa: verde in marcia, gialla in riparazione, rossa a linea ferma
  plain(parent, [0.06, 0.16, 0.06], [0.72, 3.05, pressZ], mat.inset);
  const lamp = (y) => live(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.17, 20), mat.dim, parent, [0.72, y, pressZ], false));
  const lamps = { ok: lamp(3.3), warn: lamp(3.48), down: lamp(3.66) };

  // Fumo: qualche cubetto che sale finché la pressa è calda
  const smoke = [0, 1, 2, 3, 4, 5].map((i) => live(plain(parent, [0.2, 0.2, 0.2], [((i * 7) % 5) * 0.16 - 0.32, 0, pressZ], mat.smoke)));

  /* ---------- Telecamera di controllo, a fine nastro, puntata sulla presa ---------- */
  const eye = new THREE.Vector3(-0.78, 1.45, 1.5);
  const aim = new THREE.Vector3(0, BELT_Y + PIECE.pressed, STATIONS[2]).sub(eye);
  block(parent, [0.16, 1.4, 0.16], [-0.92, 0, 1.62]);
  const head = sub(eye.toArray());
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), aim.clone().normalize());
  block(head, [0.24, 0.24, 0.4], [0, -0.12, -0.2]);
  plain(head, [0.13, 0.13, 0.03], [0, -0.065, 0.01], mat.inset);
  const beam = live(plain(head, [0.025, 0.025, aim.length()], [0, 0, aim.length() / 2], mat.ok));

  /* ---------- Quadro elettrico con il PLC ---------- */
  block(parent, [0.8, 1.7, 1], [-2.5, 0, -0.1]);
  plain(parent, [0.56, 0.36, 0.02], [-2.5, 1.16, 0.41], mat.packet);
  [0.86, 0.66, 0.46].forEach((y) => plain(parent, [0.56, 0.07, 0.02], [-2.5, y, 0.41], mat.inset));
  plain(parent, [1.5, 0.012, 0.07], [-1.4, 0.062, 0], mat.track);

  /* ---------- Pezzi ---------- */
  const makePiece = (to = parent) => {
    const g = live(sub([0, 0, 0], to));
    const shell = block(g, [PIECE.side, 1, PIECE.side], [0, 0, 0]);
    const stamp = plain(g, [0.2, 0.02, 0.2], [0, 1, 0], mat.packet); // il segno lasciato dalla pressa
    const set = ({ height, pressed, bad }) => {
      g.visible = true;
      g.scale.y = height;
      stamp.visible = pressed && !bad;
      shell.material = bad ? mat.alert : pressed ? mat.block : mat.raw;
    };
    return { g, set };
  };
  const DONE = { height: PIECE.pressed, pressed: true, bad: false };
  const onBelt = [0, 1, 2, 3].map(() => makePiece());
  const carried = makePiece();

  /* ---------- Robot: spalla, gomito, polso sempre verticale ---------- */
  outlined(new THREE.CylinderGeometry(0.42, 0.5, 0.42, 32), mat.block, parent, [ROBOT_AT[0], 0.21, ROBOT_AT[1]], 40);
  const turret = live(sub([ROBOT_AT[0], 0, ROBOT_AT[1]]));
  outlined(new THREE.CylinderGeometry(0.32, 0.36, 0.36, 32), mat.block, turret, [0, 0.6, 0], 40);
  const joint = (to, r, width) => {
    const j = outlined(new THREE.CylinderGeometry(r, r, width, 24), mat.inset, to, [0, 0, 0], 40);
    j.rotation.x = Math.PI / 2;
  };
  const upper = live(sub([0, SHOULDER_Y, 0], turret));
  block(upper, [ARM, 0.24, 0.26], [ARM / 2, -0.12, 0]);
  joint(upper, 0.2, 0.36);
  const fore = live(sub([ARM, 0, 0], upper));
  block(fore, [ARM, 0.18, 0.2], [ARM / 2, -0.09, 0]);
  joint(fore, 0.16, 0.32);
  // La pinza resta allineata agli assi, così i pezzi non ruotano mai nella presa
  const hand = live(sub());
  block(hand, [0.13, WRIST - 0.3, 0.13], [0, 0.32, 0]);
  block(hand, [0.62, 0.08, 0.2], [0, 0.27, 0], mat.packet);
  const fingers = [-1, 1].map((side) => ({ side, g: live(block(hand, [0.06, 0.28, 0.18], [0, 0, 0], mat.inset)) }));

  /* ---------- Scarti ---------- */
  const [bx, bz] = BIN_AT;
  plain(parent, [0.9, 0.05, 0.9], [bx, 0, bz], mat.block);
  [[0, 0.43, 0.9, 0.05], [0, -0.43, 0.9, 0.05], [0.43, 0, 0.05, 0.9], [-0.43, 0, 0.05, 0.9]].forEach(([x, z, w, d]) =>
    block(parent, [w, 0.5, d], [bx + x, 0.02, bz + z])
  );
  plain(parent, [0.5, 0.16, 0.02], [bx, 0.2, bz + 0.46], mat.down);
  const junk = Array.from({ length: 6 }, (_, i) => {
    const p = makePiece();
    p.set({ height: PIECE.pressed, pressed: true, bad: true });
    p.g.position.set(bx + ((i % 2) - 0.5) * 0.36, 0.06 + Math.floor(i / 2) * 0.17, bz + (((i * 3) % 4) / 3 - 0.5) * 0.3);
    p.g.rotation.y = i * 0.9;
    return p.g;
  });

  /* ---------- Carrelli con pallet ---------- */
  const pallet = (to, y) => {
    [-0.44, 0, 0.44].forEach((z) => plain(to, [1.02, 0.07, 0.14], [0, y, z], mat.track));
    return block(to, [1.06, 0.05, 1.06], [0, y + 0.07, 0]);
  };
  const carts = [0, 1].map(() => {
    const g = live(sub());
    block(g, [0.92, 0.13, 1.1], [0, 0.05, 0], mat.inset);
    plain(g, [0.5, 0.05, 0.02], [0, 0.1, 0.56], mat.packet);
    const top = live(sub([0, 0, 0], g));
    pallet(top, 0.18);
    bake(top);
    bake(g);
    const load = Array.from({ length: PER_PALLET }, (_, n) => {
      const p = makePiece(top);
      const [x, y, z] = palletSlot(n);
      p.set(DONE);
      p.g.position.set(x, PALLET_Y + y, z);
      return p.g;
    });
    return { g, top, load };
  });

  /* ---------- Scaffale ---------- */
  const rack = sub([RACK_AT[0], 0, RACK_AT[1]]);
  [-1.36, 0, 1.36].forEach((x) => [-0.55, 0.55].forEach((z) => block(rack, [0.1, 2.55, 0.1], [x, 0, z], mat.packet)));
  RACK_LEVELS.forEach((y) => block(rack, [2.72, 0.07, 1.16], [0, y - 0.07, 0]));
  const loadedPallet = (to) => {
    const g = live(sub([0, 0, 0], to));
    pallet(g, 0);
    for (let n = 0; n < PER_PALLET; n += 1) {
      const p = makePiece(g);
      const [x, y, z] = palletSlot(n);
      p.set(DONE);
      p.g.position.set(x, 0.12 + y, z);
      p.g.userData.live = false; // qui i pezzi non si muovono più da soli
    }
    return bake(g);
  };
  const shelfAt = (slot) => [((slot % 2) - 0.5) * 1.3, RACK_LEVELS[Math.floor(slot / 2)], 0];
  const stored = [0, 1, 2, 3, 4, 5].map((slot) => {
    const g = loadedPallet(rack);
    g.position.set(...shelfAt(slot));
    return g;
  });
  const flying = loadedPallet(parent);

  [parent, rack, ram, turret, upper, fore, hand].forEach(bake);

  /* ---------- Ogni frame ---------- */
  const cool = new THREE.Color();
  const glow = new THREE.Color();

  const poseRobot = ({ yaw, r, y, grip, held }) => {
    turret.rotation.y = yaw;
    const h = y + WRIST - SHOULDER_Y;
    const d = Math.min(Math.hypot(r, h), ARM * 2 - 0.001);
    const lift = Math.atan2(h, r) + Math.acos(d / (2 * ARM)); // bracci uguali: triangolo isoscele
    upper.rotation.z = lift;
    fore.rotation.z = -(Math.PI - Math.acos(1 - (d * d) / (2 * ARM * ARM)));
    hand.position.set(ROBOT_AT[0] + Math.cos(yaw) * r, y, ROBOT_AT[1] - Math.sin(yaw) * r);
    fingers.forEach(({ side, g }) => (g.position.x = side * (0.31 - grip * 0.07)));
    carried.g.visible = Boolean(held);
    if (held) {
      carried.set(held);
      carried.g.position.copy(hand.position);
    }
  };

  return function draw(line, clock, repairing) {
    slats.forEach((s, i) => (s.position.z = start + ((i * SLAT + line.travel) % (slats.length * SLAT)) + 0.05));
    onBelt.forEach((p, i) => {
      const piece = line.pieces[i];
      // Dentro l'alimentatore il pezzo non si vede
      if (!piece || piece.z < -2.9) {
        p.g.visible = false;
        return;
      }
      p.set(piece);
      p.g.position.set(0, BELT_Y, piece.z);
    });
    ram.position.y = BELT_Y + 0.95 + (PIECE.pressed - 0.95) * line.press;

    const hot = clamp((line.temp - COLD - 3) / (HOT - COLD));
    heat.color.copy(cool.copy(mat.block.color)).lerp(glow.copy(mat.alert.color), hot);
    smoke.forEach((s, i) => {
      const k = (clock * 0.45 + i / smoke.length) % 1;
      s.position.y = 3.05 + k * 1.5;
      s.scale.setScalar(Math.max(Math.sin(k * Math.PI) * hot, 0.001));
      s.rotation.y = clock + i;
      s.visible = hot > 0.15;
    });

    const blink = Math.sin(clock * 9) > -0.2;
    const stopped = line.status !== 'run';
    lamps.ok.material = !stopped ? mat.ok : mat.dim;
    lamps.warn.material = repairing || (line.fault && !stopped) ? mat.warn : mat.dim;
    lamps.down.material = stopped && !repairing && blink ? mat.down : mat.dim;

    const inspected = line.pieces.find((p) => p.station === 2);
    beam.visible = Boolean(inspected) && (line.checking > 0 || inspected.bad);
    beam.material = inspected?.bad ? mat.down : mat.ok;

    poseRobot(line.robot);
    junk.forEach((g, i) => (g.visible = i < Math.min(line.scrap, junk.length)));

    carts.forEach(({ g, top, load }, i) => {
      const c = line.carts[i];
      g.position.set(c.at[0], 0, c.at[1]);
      top.visible = c.state !== 'storing';
      load.forEach((p, n) => (p.visible = n < c.load));
    });
    stored.forEach((g, i) => {
      g.visible = line.rack[i] > 0;
      g.scale.setScalar(Math.max(smooth(line.rack[i]), 0.001));
    });

    // Il pallet sale all'altezza del ripiano, poi scivola dentro
    flying.visible = Boolean(line.storing);
    if (line.storing) {
      const { slot, k, x } = line.storing;
      const [sx, sy, sz] = shelfAt(slot);
      const cart = line.carts.find((c) => c.state === 'storing');
      const up = smooth(clamp(k / 0.5));
      const slide = smooth(clamp((k - 0.5) / 0.5));
      flying.position.set(
        x + (RACK_AT[0] + sx - x) * slide,
        0.18 + (sy - 0.18) * up,
        cart.at[1] + (RACK_AT[1] + sz - cart.at[1]) * slide
      );
    }
  };
}
