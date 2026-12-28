import * as THREE from 'three';
import { LINE_AT, NODES, PATHS, SERVICE_SLOTS, SHOTS, SPAN, WALK, WORKER_SLOTS, isNarrow, pointAt } from './layout.js';
import { bake, live } from './bake.js';
import { createLineModel } from './lineModel.js';
import { SAMPLES, createSimulation } from './simulation.js';

const THEMES = {
  light: { block: '#ffffff', edge: '#1b2530', edgeOpacity: 0.5, plate: '#e6eaed', track: '#b9c2ca', inset: '#1b2530', raw: '#c3ccd4', slat: '#3d4a57', packet: '#1d45e8', telemetry: '#0f1317', ok: '#12a05c', down: '#e0352b', shadow: 0.16, sky: 2.1, sun: 1.9 },
  dark: { block: '#2b333c', edge: '#9aa7b5', edgeOpacity: 0.5, plate: '#1a2027', track: '#3b4651', inset: '#0c0f12', raw: '#66727f', slat: '#2a323a', packet: '#6d8cff', telemetry: '#e8edf2', ok: '#35c97f', down: '#ff5b50', shadow: 0.45, sky: 2.0, sun: 2.4 },
};
const MAX_PACKETS = 240;
const PACKET_Y = 0.24;
const smooth = (k) => k * k * (3 - 2 * k);

/**
 * Modello 3D del sistema. Non conosce React: riceve un canvas, le etichette
 * HTML da agganciare ai nodi, una callback per le metriche e `freeBox`, che
 * dice quale fascia verticale dello schermo è libera dal testo in apertura.
 */
export function createScene({ canvas, labels, onStats, freeBox, theme, running }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 120);
  const sky = new THREE.HemisphereLight('#ffffff', '#c9d2da', 2);
  const sun = new THREE.DirectionalLight('#ffffff', 2);
  sun.position.set(6, 20, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 50 });
  scene.add(sky, sun);

  /* ---------- Materiali: uno per ruolo, ricolorati al cambio tema ---------- */
  const lambert = () => new THREE.MeshLambertMaterial();
  const flat = () => new THREE.MeshBasicMaterial();
  const mat = {
    block: lambert(), plate: lambert(), track: flat(), inset: flat(), packet: lambert(),
    telemetry: lambert(), alert: lambert(), ok: flat(), down: flat(), dim: flat(), warn: flat(),
    raw: lambert(), slat: flat(), smoke: lambert(),
    edge: new THREE.LineBasicMaterial({ transparent: true }),
    shadow: new THREE.ShadowMaterial(),
  };

  /* ---------- Mattoncini ---------- */
  const mesh = (geometry, material, parent, [x, y, z], shadows = true) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.castShadow = shadows;
    m.receiveShadow = shadows;
    parent.add(m);
    return m;
  };
  const outlined = (geometry, material, parent, position, angle = 20) => {
    const m = mesh(geometry, material, parent, position);
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry, angle), mat.edge));
    return m;
  };
  /** Parallelepipedo appoggiato su y: più comodo che ragionare sul centro. */
  const block = (parent, [w, h, d], [x, y, z], material = mat.block) =>
    outlined(new THREE.BoxGeometry(w, h, d), material, parent, [x, y + h / 2, z]);
  const plain = (parent, [w, h, d], [x, y, z], material) =>
    mesh(new THREE.BoxGeometry(w, h, d), material, parent, [x, y + h / 2, z], false);
  const group = ([x, z], parent = scene) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
  };

  const floor = mesh(new THREE.PlaneGeometry(80, 80), mat.shadow, scene, [0, 0, 0]);
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;

  /* ---------- Tracciati ---------- */
  const tracks = new THREE.Group();
  scene.add(tracks);
  const seen = new Set();
  Object.values(PATHS).flat().forEach(({ points }) => {
    points.slice(1).forEach((b, i) => {
      const a = points[i];
      const key = [a, b].map(String).sort().join('|');
      if (seen.has(key)) return;
      seen.add(key);
      const w = Math.abs(a[0] - b[0]) + 0.07;
      const d = Math.abs(a[1] - b[1]) + 0.07;
      plain(tracks, [w, 0.012, d], [(a[0] + b[0]) / 2, 0.062, (a[1] + b[1]) / 2], mat.track);
    });
  });

  bake(tracks);

  /* ---------- Nodi ---------- */
  const builds = []; // gruppi che si costruiscono all'avvio, nell'ordine
  const node = (at) => {
    const g = group(at);
    builds.push(g);
    return g;
  };

  // Client web: una finestra in piedi
  const web = node(NODES.web.at);
  block(web, [2.6, 0.12, 0.9], [0, 0, 0]);
  block(web, [2.5, 1.6, 0.14], [0, 0.12, 0]);
  plain(web, [2.5, 0.16, 0.02], [0, 1.54, 0.08], mat.inset);
  plain(web, [0.55, 1.1, 0.02], [-0.85, 0.28, 0.08], mat.track);
  const webScreen = live(plain(web, [1.4, 0.5, 0.02], [0.3, 0.88, 0.08], mat.packet));
  plain(web, [0.64, 0.42, 0.02], [-0.08, 0.28, 0.08], mat.track);
  plain(web, [0.64, 0.42, 0.02], [0.68, 0.28, 0.08], mat.track);

  // App mobile
  const mobile = node(NODES.mobile.at);
  block(mobile, [1.1, 0.12, 0.9], [0, 0, 0]);
  block(mobile, [0.86, 1.6, 0.14], [0, 0.12, 0]);
  const mobileScreen = live(plain(mobile, [0.68, 0.34, 0.02], [0, 1.2, 0.08], mat.packet));
  [0.92, 0.68, 0.44].forEach((y) => plain(mobile, [0.68, 0.14, 0.02], [0, y, 0.08], mat.track));

  // Gateway: un ponte che il traffico attraversa
  const gateway = node(NODES.gateway.at);
  block(gateway, [3.6, 0.6, 1], [0, 0.1, 0]);
  const ports = [-1.2, -0.4, 0.4, 1.2].map((x) => live(plain(gateway, [0.5, 0.26, 0.02], [x, 0.26, 0.51], mat.inset)));

  // Istanze: rack con feritoie, led di stato e tetto su cui si accumula la coda
  block(scene, [7.9, 0.05, 5], [-0.75, 0, 0.5], mat.plate);
  const rack = ([w, h], at) => {
    const g = group(at);
    const body = new THREE.Group();
    g.add(body);
    const shell = live(block(body, [w, h, w], [0, 0.05, 0]));
    const rows = Math.floor((h - 0.3) / 0.3);
    for (let r = 0; r < rows; r += 1) {
      plain(body, [w * 0.62, 0.09, 0.02], [-w * 0.09, 0.27 + r * 0.3, w / 2 + 0.005], mat.inset);
      plain(body, [0.02, 0.09, w * 0.72], [w / 2 + 0.005, 0.27 + r * 0.3, 0], mat.inset);
    }
    const led = live(plain(body, [w * 0.12, 0.12, 0.03], [w * 0.36, h - 0.24, w / 2 + 0.005], mat.ok));
    // L'impronta resta visibile anche quando l'istanza è spenta
    const slot = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.001, w)), mat.edge);
    slot.position.y = 0.06;
    g.add(slot);
    bake(body);
    return { body, shell, led, height: h };
  };
  const services = SERVICE_SLOTS.map((at) => rack([1.4, 1.75], at));
  const workers = WORKER_SLOTS.map((at) => {
    const r = rack([1.3, 1.15], at);
    r.rotor = live(block(r.body, [0.8, 0.1, 0.22], [0, 1.26, 0]));
    return r;
  });

  // Database: tre dischi
  const sql = node(NODES.sql.at);
  [0, 0.58, 1.16].forEach((y) =>
    outlined(new THREE.CylinderGeometry(1.25, 1.25, 0.46, 56), mat.block, sql, [0, y + 0.23, 0], 40)
  );
  const rings = [0.46, 1.04].map((y) => live(mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.12, 40), mat.inset, sql, [0, y + 0.06, 0])));

  // Kafka: una vasca con le celle dei messaggi
  const kafka = node([7.5, -2.45]);
  block(kafka, [1.5, 0.16, 4.6], [0, 0, 0]);
  [-0.68, 0.68].forEach((x) => block(kafka, [0.14, 0.62, 4.6], [x, 0.16, 0]));

  // LLM: un cubo di cubi, alcuni accesi
  const llm = node(NODES.llm.at);
  const cells = [];
  for (let i = 0; i < 27; i += 1) {
    const at = [((i % 3) - 1) * 0.62, Math.floor(i / 9) * 0.62, ((Math.floor(i / 3) % 3) - 1) * 0.62];
    cells.push(block(llm, [0.52, 0.52, 0.52], at));
  }

  // Linea di produzione: la geometria sta in lineModel.js, la logica in line.js
  const plc = node(LINE_AT);
  const drawLine = createLineModel({ parent: plc, kit: { block, plain, outlined, mesh }, mat });

  // Tecnico: gilet blu e casco, aspetta vicino all'app che lo avviserà
  const person = group(WALK.points[0]);
  builds.push(person);
  const legs = [-0.09, 0.09].map((x) => {
    const hip = new THREE.Group();
    hip.position.set(x, 0.42, 0);
    person.add(hip);
    block(hip, [0.13, 0.42, 0.15], [0, -0.42, 0], mat.inset);
    return hip;
  });
  const torso = new THREE.Group();
  torso.position.y = 0.42;
  person.add(torso);
  block(torso, [0.38, 0.46, 0.24], [0, 0, 0], mat.packet);
  mesh(new THREE.SphereGeometry(0.15, 20, 14), mat.raw, torso, [0, 0.62, 0]);
  mesh(new THREE.SphereGeometry(0.175, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat.block, torso, [0, 0.64, 0]);
  const arm = new THREE.Group();
  arm.position.set(0.25, 0.42, 0);
  torso.add(arm);
  block(arm, [0.11, 0.4, 0.12], [0, -0.4, 0], mat.packet);

  const drawTechnician = () => {
    const { d, state } = sim.technician;
    const [x, z] = pointAt(WALK, d);
    const [ax, az] = pointAt(WALK, d + (state === 'back' ? -0.1 : 0.1));
    person.position.set(x, 0, z);
    const walking = state === 'back' || (state === 'going' && d < WALK.length);
    if (walking && (ax !== x || az !== z)) person.rotation.y = Math.atan2(ax - x, az - z);
    else if (state === 'repairing' || state === 'going') person.rotation.y = Math.PI / 2; // verso la pressa
    else person.rotation.y = Math.PI * 0.2;
    legs.forEach((leg, i) => (leg.rotation.x = walking ? Math.sin(d * 7 + i * Math.PI) * 0.6 : 0));
    arm.rotation.x = state === 'repairing' ? -1.5 + Math.sin(clock * 14) * 0.35 : walking ? Math.sin(d * 7) * 0.5 : 0;
  };

  // Analisi: un cruscotto con le ultime letture, una barra ciascuna
  const analytics = node(NODES.analytics.at);
  block(analytics, [2.4, 0.12, 2.2], [0, 0, 0]);
  block(analytics, [2.4, 1.9, 0.14], [0, 0.12, -0.95]);
  plain(analytics, [2.1, 0.12, 0.02], [0, 1.74, -0.87], mat.inset);
  [0.62, 1.02, 1.42].forEach((y) => plain(analytics, [2.1, 0.02, 0.02], [0, y, -0.87], mat.track));
  const bars = Array.from({ length: SAMPLES }, (_, i) => {
    const bar = live(new THREE.Group());
    bar.position.set(-0.95 + i * 0.211, 0.12, 0.1);
    analytics.add(bar);
    return { bar, shell: block(bar, [0.15, 1, 0.2], [0, 0, 0]), height: 0.5 };
  });

  // ERP: tre moduli affiancati (ordini, magazzino, produzione)
  const erp = node(NODES.erp.at);
  block(erp, [3, 0.12, 3], [0, 0, 0]);
  const modules = [1.5, 2.2, 1.1].map((h, i) => {
    const x = -0.95 + i * 0.95;
    block(erp, [0.82, h, 2.3], [x, 0.12, 0]);
    for (let y = 0.34; y < h - 0.2; y += 0.34) {
      plain(erp, [0.6, 0.2, 0.02], [x, y, 1.16], mat.track);
      plain(erp, [0.18, 0.05, 0.03], [x, y + 0.08, 1.17], mat.inset);
    }
    return live(plain(erp, [0.5, 0.03, 0.5], [x, 0.12 + h, 0.6], mat.track));
  });

  [web, mobile, gateway, sql, kafka, analytics, erp].forEach(bake);

  /* ---------- Messaggi: istanze di uno stesso cubo ---------- */
  const cube = new THREE.BoxGeometry(0.27, 0.27, 0.27);
  const pool = (material) => {
    const m = new THREE.InstancedMesh(cube, material, MAX_PACKETS);
    m.castShadow = true;
    m.frustumCulled = false;
    scene.add(m);
    return m;
  };
  const pools = { request: pool(mat.packet), telemetry: pool(mat.telemetry), alert: pool(mat.alert) };
  const matrix = new THREE.Matrix4();

  const roofs = SERVICE_SLOTS.map(() => 0);
  const ease = (speed, dt) => 1 - Math.exp(-speed * dt);

  const drawPackets = (dt) => {
    const count = { request: 0, telemetry: 0, alert: 0 };
    const put = (kind, x, y, z, size = 1) => {
      if (count[kind] >= MAX_PACKETS || size < 0.02) return;
      matrix.makeScale(size, size, size).setPosition(x, y, z);
      pools[kind].setMatrixAt(count[kind], matrix);
      count[kind] += 1;
    };
    sim.packets.forEach((p) => {
      const [x, z] = pointAt(p.path, p.d);
      put(p.kind, x, PACKET_Y, z);
    });
    // Sui tetti la coda cresce e cala un cubo alla volta, senza scatti
    sim.services.forEach((s, i) => {
      const [x, z] = SERVICE_SLOTS[i];
      roofs[i] += (Math.min(s.queue, 18) - roofs[i]) * ease(12, dt);
      for (let q = 0; q < roofs[i]; q += 1) {
        const layer = Math.floor(q / 9);
        put('request', x + ((q % 3) - 1) * 0.38, 1.95 + layer * 0.32, z + ((Math.floor(q / 3) % 3) - 1) * 0.38, Math.min(roofs[i] - q, 1));
      }
    });
    // In Kafka ogni messaggio entra da un capo e avanza man mano che la coda scorre
    sim.broker.slice(0, 30).forEach((m, q) => {
      const goal = [7.5 + ((q % 3) - 1) * 0.38, -4.45 + Math.floor(q / 3) * 0.44];
      m.spot ??= [7.5, -0.4];
      m.spot = m.spot.map((v, i) => v + (goal[i] - v) * ease(6, dt));
      put(sim.kindOf(m), m.spot[0], 0.32, m.spot[1]);
    });
    Object.entries(pools).forEach(([kind, m]) => {
      m.count = count[kind];
      m.instanceMatrix.needsUpdate = true;
    });
  };

  /* ---------- Stato ---------- */
  const sim = createSimulation();
  for (let i = 0; i < 280; i += 1) sim.step(0.05); // si parte a regime, non da vuoto
  let playing = running;
  let clock = 0;
  let intro = running ? 0 : 1;
  let shot = 0; // posizione fra le inquadrature, anche frazionaria
  let eased = 0;
  const pointer = { x: 0, y: 0, sx: 0 };
  let size = { w: 1, h: 1 };
  let free = { top: 0, bottom: 1 };

  const applyInstance = (view, state) => {
    view.body.scale.y = Math.max(state.level * introScale(4), 0.001);
    view.body.visible = state.level > 0.02;
    view.led.material = state.state === 'up' ? mat.ok : mat.down;
  };
  const introScale = (order) => smooth(Math.min(Math.max(intro * 2.4 - order * 0.16, 0), 1));

  const update = (dt) => {
    const { pulse, incident } = sim;
    const open = incident && !incident.repaired;
    builds.forEach((g, i) => (g.scale.y = Math.max(introScale(Math.min(i, 9)), 0.001)));
    services.forEach((v, i) => applyInstance(v, sim.services[i]));
    workers.forEach((v, i) => {
      applyInstance(v, sim.workers[i]);
      if (sim.workers[i].queue && playing) v.rotor.rotation.y += dt * 6;
    });

    // Ogni nodo si accende solo quando sta davvero lavorando
    cells.forEach((c, i) => (c.material = sim.thinking > 0 && (Math.floor(clock * 6) * 7 + i * 5) % 6 === 0 ? mat.packet : mat.block));
    rings.forEach((m) => (m.material = pulse.sql > 0.3 ? mat.packet : mat.inset));
    ports.forEach((m, i) => (m.material = pulse.gateway > i * 0.2 + 0.1 ? mat.packet : mat.inset));
    webScreen.material = open && incident.job ? mat.alert : mat.packet;
    mobileScreen.material = open && incident.notified ? mat.alert : mat.packet;
    // Moduli dell'ERP: ordini, magazzino, produzione
    modules[0].material = pulse.orders ? mat.packet : mat.track;
    modules[1].material = pulse.stock ? mat.packet : mat.track;
    modules[2].material = open && incident.job ? mat.alert : incident?.repaired ? mat.ok : mat.track;

    drawLine(sim.line, clock, sim.technician.state === 'repairing');
    drawTechnician();

    bars.forEach((b, i) => {
      const sample = sim.samples[i];
      const goal = sample ? 0.12 + Math.max(sample.value - 53, 0) * 0.045 : 0.05;
      b.height += (goal - b.height) * ease(12, dt);
      b.bar.scale.y = Math.max(b.height, 0.02);
      b.shell.material = sample?.alert ? mat.alert : mat.packet;
    });
    drawPackets(dt);
  };

  /* ---------- Camera ---------- */
  const target = new THREE.Vector3();
  const from = new THREE.Vector3();
  const KEY_NODES = ['plc', 'analytics', 'erp'];
  let openingScale = 0; // pixel per unità nell'inquadratura iniziale
  const placeCamera = () => {
    const i = Math.min(Math.floor(eased), SHOTS.length - 2);
    // Ogni inquadratura resta ferma per un po' prima di passare alla prossima
    const k = smooth(Math.min(Math.max((eased - i - 0.2) / 0.6, 0), 1));
    const a = SHOTS[i];
    const b = SHOTS[i + 1];
    target.fromArray(a.target).lerp(from.fromArray(b.target), k);
    const narrow = isNarrow(size.w, size.h);
    const aspect = size.w / size.h;
    // Metà altezza visibile e quanto il soggetto sta sopra il centro
    const framing = (n) => {
      if (n === 0) {
        const scale = Math.min((size.w * (narrow ? 1 : 0.62)) / SPAN[0], (free.bottom - free.top) / SPAN[1]);
        openingScale = scale;
        return [size.h / 2 / scale, 1 - (free.top + free.bottom) / size.h];
      }
      const { half } = SHOTS[n];
      // Su schermi stretti comanda la larghezza, e il testo sta in basso
      return narrow ? [Math.max(half * 0.95, (half * 0.92) / aspect), 0.26] : [half * Math.max(1, 1.55 / aspect), 0];
    };
    const [h, up] = framing(i).map((v, j) => THREE.MathUtils.lerp(v, framing(i + 1)[j], k));
    const w = h * aspect;
    const right = narrow ? 0 : 0.3; // su schermi larghi il soggetto sta a destra del testo
    Object.assign(camera, { left: -w * (1 + right), right: w * (1 - right), top: h * (1 - up), bottom: -h * (1 + up) });
    camera.updateProjectionMatrix();
    const turn = THREE.MathUtils.degToRad(45 + THREE.MathUtils.lerp(a.turn, b.turn, k) + pointer.sx * 5);
    camera.position.set(Math.sin(turn) * 34, 27, Math.cos(turn) * 34).add(target);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    return SHOTS[k > 0.5 ? i + 1 : i].labels;
  };

  const spot = new THREE.Vector3();
  const placeLabels = (visible) => {
    Object.entries(labels).forEach(([id, el]) => {
      const { at, top } = NODES[id];
      spot.set(at[0], top, at[1]).project(camera);
      const x = ((spot.x + 1) / 2) * size.w;
      const y = ((1 - spot.y) / 2) * size.h;
      // Vicino al bordo l'indicatore rientra, ma il gambo continua a puntare il nodo
      const half = el.offsetWidth / 2 + 8;
      const inside = Math.min(Math.max(x, half), size.w - half);
      el.style.transform = `translate(${inside.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      el.style.setProperty('--stem', `${(x - inside).toFixed(1)}px`);
      const narrow = isNarrow(size.w, size.h);
      // In apertura, se il modello è piccolo, restano solo i nodi principali o nessuno
      const opening = eased < 0.5;
      const crowded = opening && (narrow || openingScale < 20 || (openingScale < 27 && !KEY_NODES.includes(id)));
      // Fuori dai bordi, o sotto al testo, un indicatore darebbe solo fastidio
      const left = narrow ? 24 : eased > 0.5 ? size.w * 0.42 : 0;
      const fits = x > left && x < size.w - 24 && y > (narrow ? 130 : 110) && y < size.h - 20;
      // Sul telefono c'è posto per un indicatore solo: il protagonista della scena
      const shown = narrow ? visible[0] === id : visible.includes(id);
      el.style.opacity = shown && intro > 0.8 && !crowded && fits ? 1 : 0;
    });
  };

  /* ---------- Ciclo di disegno ---------- */
  let frame = 0;
  let last = 0;
  let lastStats = 0;
  let onScreen = true;

  const render = (dt = 0) => {
    update(dt);
    placeLabels(placeCamera());
    renderer.render(scene, camera);
  };
  const reportStats = () => onStats(sim.stats());

  const tick = (now) => {
    // Il timestamp del primo frame può precedere `last`: mai un passo negativo
    const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
    last = now;
    const moving = Math.abs(shot - eased) > 0.0005;
    eased = moving ? eased + (shot - eased) * Math.min(1, dt * 7) : shot;
    pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 3);
    if (intro < 1) intro = Math.min(1, intro + dt / 1.6);
    if (playing) {
      sim.step(dt);
      clock += dt;
    }
    render(playing ? dt : 0);
    if (now - lastStats > 250) {
      lastStats = now;
      reportStats();
    }
    // In pausa si continua solo finché c'è qualcosa da assestare
    frame = playing || moving || intro < 1 ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (frame || !onScreen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const sleep = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const refit = () => {
    size = { w: canvas.clientWidth, h: canvas.clientHeight };
    if (!size.w || !size.h) return;
    free = freeBox(size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size.w, size.h, false);
    render();
  };
  const resize = new ResizeObserver(refit);
  resize.observe(canvas);

  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (onScreen) wake();
    else sleep();
  });
  io.observe(canvas);
  const onVisibility = () => (document.hidden ? sleep() : wake());
  document.addEventListener('visibilitychange', onVisibility);

  /* ---------- Puntatore: clic per spegnere un'istanza ---------- */
  const ray = new THREE.Raycaster();
  const shells = [...services, ...workers].map((v) => v.shell);
  const pick = (e) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2),
      camera
    );
    const hit = ray.intersectObjects(shells, false)[0];
    return hit ? [...sim.services, ...sim.workers][shells.indexOf(hit.object)] : null;
  };
  const onMove = (e) => {
    if (e.pointerType === 'mouse' && playing) pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    canvas.style.cursor = pick(e)?.state === 'up' ? 'pointer' : '';
  };
  const onClick = (e) => {
    const instance = pick(e);
    if (instance && sim.kill(instance)) reportStats();
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('click', onClick);

  const setTheme = (name) => {
    const t = THEMES[name];
    ['block', 'edge', 'plate', 'track', 'inset', 'packet', 'telemetry', 'ok', 'down'].forEach((k) => mat[k].color.set(t[k]));
    mat.alert.color.set(t.down);
    mat.dim.color.set(t.track);
    mat.warn.color.set('#f2a60d');
    mat.raw.color.set(t.raw);
    mat.slat.color.set(t.slat);
    mat.smoke.color.set(t.track);
    mat.edge.opacity = t.edgeOpacity;
    mat.shadow.opacity = t.shadow;
    sky.intensity = t.sky;
    sun.intensity = t.sun;
    wake();
  };
  setTheme(theme);
  reportStats();

  return {
    setTheme,
    refit, // da chiamare se il testo cambia altezza, per esempio con la lingua
    setRate: (rate) => {
      sim.rate = rate;
    },
    setShot: (value) => {
      shot = Math.min(Math.max(value, 0), SHOTS.length - 1);
      if (!running) eased = shot; // movimento ridotto: niente carrellate
      wake();
    },
    setPlaying: (value) => {
      playing = value;
      wake();
    },
    killBusiest: () => {
      sim.killBusiest();
      reportStats();
    },
    triggerAnomaly: () => {
      sim.triggerAnomaly();
      reportStats();
    },
    dispose: () => {
      sleep();
      resize.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('click', onClick);
      scene.traverse((o) => o.geometry?.dispose());
      Object.values(mat).forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
