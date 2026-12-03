import { C } from './config.js';
export class WorldClock {
  reset() { this.scale = C.time.floor; this.energy = 0; }
  look(angle) {
    this.energy = Math.min(1, this.energy + angle * C.time.turn / C.step);
  }
  action() { this.energy = C.time.pulse; }
  step(motion, dt) {
    const t = C.time;
    const activity = Math.min(1, Math.max(motion, this.energy));
    const target = t.floor + (t.ceiling - t.floor) * activity;
    this.scale += (target - this.scale) * (1 - Math.exp(-t.ease * dt));
    this.energy *= Math.exp(-t.decay * dt);
    return dt * this.scale;
  }
}
