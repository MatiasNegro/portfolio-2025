/**
 * Linea di produzione, solo logica: alimentatore → pressa → controllo e robot
 * → pallet → carrello → scaffale. Ogni passaggio aspetta quello prima: il
 * nastro non avanza se il robot non ha tolto il pezzo, il robot non posa se
 * non c'è un pallet. Coordinate [x, z] relative al centro della linea.
 */
export const STATIONS = [-3.1, -1.1, 0.9]; // alimentatore, pressa, presa
export const BELT_Y = 0.52;
export const PIECE = { raw: 0.34, pressed: 0.22, side: 0.42 };
export const ROBOT_AT = [1.95, 0.9];
export const BIN_AT = [1.95, -0.95];
export const CART_AT = [1.95, 2.65];
export const PALLET_Y = 0.3;
export const RACK_AT = [3.75, -3.5];
export const RACK_LEVELS = [0.14, 0.94, 1.74];
const RACK_COLUMNS = [3.1, 4.4];
const CART_WAIT = [1.95, 4.2];
const RACK_FRONT = -2.1;
const PITCH = 2;
const DWELL = 1.5;
const MOVE = 0.8;
const PRESS_TIME = 1;
const CART_SPEED = 2;
const STORE_TIME = 1.3;
export const PER_PALLET = 8;
const HOT = 70; // °C oltre i quali la pressa rovina i pezzi

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const smooth = (k) => k * k * (3 - 2 * k);
const mix = (a, b, k) => a + (b - a) * k;

/** Posto sul pallet: 2×2 per due strati, dal fondo verso chi guarda. */
export const palletSlot = (n) => [((n % 2) - 0.5) * 0.48, Math.floor(n / 4) * PIECE.pressed, ((Math.floor(n / 2) % 2) - 0.5) * 0.48];

/** Posizione [x, y, z] → posa della punta in coordinate polari attorno al robot. */
const polar = ([x, y, z]) => {
  const dx = x - ROBOT_AT[0];
  const dz = z - ROBOT_AT[1];
  let yaw = Math.atan2(-dz, dx);
  if (yaw < 0) yaw += Math.PI * 2; // presa a π, pallet a 3π/2, scarto a π/2: mai un giro a vuoto
  return { yaw, r: Math.hypot(dx, dz), y };
};
const SAFE_Y = 1.5;
const PICK = [0, BELT_Y, STATIONS[2]];
const above = ([x, , z]) => [x, SAFE_Y, z];

export function createLine({ onStop, onStored }) {
  const line = {
    status: 'run', // run | stopped
    temp: 60,
    fault: false,
    pieces: [], // sul nastro: { station, z, height, pressed, bad }
    travel: 0, // quanto è avanzato il nastro in tutto
    press: 0, // 0 su, 1 a contatto
    checking: 0, // la telecamera sta guardando un pezzo
    robot: { ...polar(above(PICK)), grip: 0, held: null },
    carts: [
      { at: [...CART_AT], state: 'station', load: 5, route: null, d: 0 },
      { at: [...CART_WAIT], state: 'wait', load: 0, route: null, d: 0 },
    ],
    rack: [1, 1, 0, 0, 0, 0], // riempimento visibile di ogni ripiano, 0..1
    storing: null, // pallet in viaggio fra carrello e scaffale: { slot, k, x }
    scrap: 0,
    good: 0,
  };
  let phase = 'dwell';
  let t = 0;
  let pressing = null;
  let shipping = false;
  let steps = []; // gesti del robot ancora da compiere

  /* ---------- Nastro, pressa, controllo ---------- */
  const at = (station) => line.pieces.find((p) => p.station === station);
  const feed = () => line.pieces.push({ station: 0, z: STATIONS[0], height: PIECE.raw, pressed: false, bad: false });

  const arrive = () => {
    phase = 'dwell';
    t = 0;
    const ready = at(2);
    if (ready) {
      line.checking = 1;
      if (ready.bad) {
        line.status = 'stopped';
        onStop();
      }
      pick(ready);
    }
    startPress();
  };
  const startPress = () => {
    const raw = at(1);
    if (raw && !raw.pressed && line.status === 'run') pressing = { piece: raw, t: 0 };
  };

  const stepBelt = (dt) => {
    line.checking = Math.max(0, line.checking - dt * 1.6);
    if (pressing) {
      pressing.t += dt;
      const k = pressing.t / PRESS_TIME;
      // Scende, preme un istante, risale
      line.press = k < 0.4 ? smooth(clamp(k / 0.4)) : k < 0.55 ? 1 : 1 - smooth(clamp((k - 0.55) / 0.45));
      const { piece } = pressing;
      const ramHeight = mix(0.95, PIECE.pressed, line.press); // distanza della mazza dal nastro
      if (!piece.pressed) piece.height = Math.min(piece.height, Math.max(ramHeight, PIECE.pressed));
      if (k >= 0.45 && !piece.pressed) {
        piece.pressed = true;
        piece.height = PIECE.pressed;
        piece.bad = line.temp > HOT;
      }
      if (k >= 1) {
        pressing = null;
        line.press = 0;
      }
    }
    if (line.status !== 'run') return;
    t += dt;
    if (phase === 'dwell') {
      if (t < DWELL || at(2) || pressing) return;
      phase = 'move';
      t = 0;
      feed();
    }
    const k = smooth(clamp(t / MOVE));
    const before = line.shift ?? 0;
    line.shift = k * PITCH;
    line.travel += line.shift - before;
    line.pieces.forEach((p) => (p.z = STATIONS[p.station] + (p.station < 2 ? line.shift : 0)));
    if (t < MOVE) return;
    line.shift = 0;
    line.pieces.forEach((p) => {
      p.station += 1;
      p.z = STATIONS[p.station];
    });
    arrive();
  };

  /* ---------- Robot ---------- */
  const { robot } = line;
  const go = (point, time) => steps.push({ point, time });
  const act = (run, time = 0) => steps.push({ run, time });
  const waitFor = (test) => steps.push({ test });

  const cart = () => line.carts.find((c) => c.state === 'station');

  function pick(piece) {
    // Dopo uno scarto il braccio è rimasto da parte: gli serve più tempo per tornare
    steps.push({
      plan: () => [{ point: above(PICK), time: Math.abs(robot.yaw - Math.PI) > 0.2 ? 0.5 : 0.15 }],
    });
    go(PICK, 0.3);
    act(() => {
      robot.closing = 1;
    }, 0.16);
    act(() => {
      robot.held = piece;
      line.pieces = line.pieces.filter((p) => p !== piece);
    });
    go(above(PICK), 0.3);
    if (piece.bad) {
      const drop = [BIN_AT[0], 0.75, BIN_AT[1]];
      go(above(drop), 0.5);
      go(drop, 0.25);
      act(() => {
        robot.closing = 0;
        robot.held = null;
        line.scrap += 1;
      }, 0.14);
      go(above(drop), 0.25); // resta qui, lontano da chi viene a riparare
      return;
    }
    waitFor(() => cart());
    steps.push({
      plan: () => {
        const c = cart();
        const [x, y, z] = palletSlot(c.load);
        const slot = [CART_AT[0] + x, PALLET_Y + y, CART_AT[1] + z];
        return [
          { point: above(slot), time: 0.5 },
          { point: slot, time: 0.3 },
          {
            time: 0.14,
            run: () => {
              robot.closing = 0;
              robot.held = null;
              c.load += 1;
              line.good += 1;
            },
          },
          { point: above(slot), time: 0.25 },
          { run: () => c.load >= PER_PALLET && dispatch(c), time: 0 },
        ];
      },
    });
    go(above(PICK), 0.5);
  }

  const stepRobot = (dt) => {
    robot.grip += (( robot.closing ?? 0) - robot.grip) * Math.min(1, dt * 16);
    let left = dt;
    while (steps.length && left > 0) {
      const s = steps[0];
      if (s.test) {
        if (!s.test()) return;
        steps.shift();
      } else if (s.plan) {
        steps.splice(0, 1, ...s.plan());
      } else {
        if (s.t === undefined) {
          s.t = 0;
          if (s.point) {
            s.from = { yaw: robot.yaw, r: robot.r, y: robot.y };
            s.to = polar(s.point);
          }
          s.run?.();
        }
        const used = Math.min(left, s.time - s.t);
        s.t += used;
        left -= used;
        if (s.point) {
          const k = smooth(clamp(s.t / s.time));
          ['yaw', 'r', 'y'].forEach((key) => (robot[key] = mix(s.from[key], s.to[key], k)));
        }
        if (s.t < s.time - 1e-6) return;
        steps.shift();
      }
    }
  };

  /* ---------- Carrelli e scaffale ---------- */
  const travelTo = (c, state, route) => {
    c.state = state;
    c.route = [[...c.at], ...route];
    c.leg = 0;
  };
  function dispatch(c) {
    const slot = line.rack.findIndex((v) => !v);
    c.slot = slot < 0 ? 0 : slot;
    const x = RACK_COLUMNS[c.slot % 2];
    travelTo(c, 'toRack', [[x, CART_AT[1]], [x, RACK_FRONT]]);
  }

  const stepCarts = (dt) => {
    line.carts.forEach((c) => {
      if (c.state === 'storing') {
        line.storing.k += dt / STORE_TIME;
        if (line.storing.k < 1) return;
        line.rack[c.slot] = 1;
        line.storing = null;
        onStored(PER_PALLET);
        if (line.rack.every(Boolean)) shipping = true;
        travelTo(c, 'toWait', [[c.at[0], CART_WAIT[1]], CART_WAIT]);
        return;
      }
      if (c.state === 'wait' && !line.carts.some((o) => o.state === 'station' || o.state === 'toStation')) {
        travelTo(c, 'toStation', [CART_AT]);
      }
      if (!c.route) return;
      let left = CART_SPEED * dt;
      while (left > 0 && c.route[c.leg + 1]) {
        const goal = c.route[c.leg + 1];
        const gap = Math.hypot(goal[0] - c.at[0], goal[1] - c.at[1]);
        if (gap <= left) {
          c.at = [...goal];
          c.leg += 1;
          left -= gap;
        } else {
          c.at = c.at.map((v, i) => v + ((goal[i] - v) / gap) * left);
          left = 0;
        }
      }
      if (c.route[c.leg + 1]) return;
      c.route = null;
      if (c.state === 'toRack') {
        c.state = 'storing';
        c.load = 0;
        line.storing = { slot: c.slot, k: 0, x: c.at[0] };
      } else c.state = c.state === 'toWait' ? 'wait' : 'station';
    });

    // Scaffale pieno: la merce viene spedita, un pallet alla volta
    if (!shipping) return;
    const i = line.rack.findIndex(Boolean);
    if (i < 0) {
      shipping = false;
      return;
    }
    line.rack[i] = Math.max(0, line.rack[i] - dt * 2.2);
    if (!line.rack[i]) onStored(-PER_PALLET);
  };

  /* ---------- Comandi ---------- */
  line.restart = () => {
    line.fault = false;
    line.temp = Math.min(line.temp, 62);
    line.status = 'run';
    phase = 'dwell';
    t = 0;
    startPress();
  };
  line.step = (dt) => {
    // La temperatura insegue il suo obiettivo: guasto, marcia normale o fermo
    const goal = line.fault ? (line.status === 'run' ? 96 : 84) : 60;
    line.temp += (goal - line.temp) * Math.min(1, dt * (line.fault ? 0.75 : 0.9));
    stepBelt(dt);
    stepRobot(dt);
    stepCarts(dt);
  };

  line.pieces.push({ station: 1, z: STATIONS[1], height: PIECE.raw, pressed: false, bad: false });
  startPress();
  return line;
}
