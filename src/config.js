// Distancias en metros. Tiempos en segundos de mundo salvo indicación.
export const C = {
  step: 1 / 120, maxFrame: 0.1, pixelRatio: 1.5,
  time: { floor: 0.03, ceiling: 1, ease: 12, turn: 0.34, decay: 7, pulse: 1 },
  player: { speed: 4.4, eye: 1.58, height: 1.86, radius: 0.32,
    mouse: 0.0018, pitch: 1.49, reach: 2.2, punch: 1.95, fistRadius: 0.18 },
  weapon: { ammo: 3, dropAmmo: 2, shotDelay: 0.28, punchDelay: 0.32,
    throwSpeed: 10, gravity: 6, itemRadius: 0.15, recoil: 0.12, settle: 14 },
  bullet: { speed: 8, radius: 0.045, life: 6, pool: 48 },
  enemy: { speed: 1.48, radius: 0.36, height: 1.94, reaction: 0.72,
    stagger: 0.17, aim: 0.63, reload: 1.4, range: 13, strike: 1.45,
    windup: 0.4, muzzle: 1.31, stride: 8, swing: 0.32, clearance: 0.09, repath: 0.3 },
  health: 1, damage: 1,
  debris: { pool: 80, burst: 12, life: 1.2, spread: 3.4, lift: 3, spin: 5 },
  ui: { tipTime: 4, interval: 0.12, sense: [0.3, 2.5, 0.1, 1], volume: [0, 1, 0.05, 0.4],
    fov: [55, 100, 1, 74] }
};
