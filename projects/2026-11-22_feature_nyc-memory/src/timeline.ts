export const FPS = 30;
export const BEAT_S = 0.575; // the reference track's beat (~104 BPM)
export const OPEN = 78; // the Studio screen recording, up to the play press
export const FILM = 2331; // the reference track, 77.7 s
export const DURATION = OPEN + FILM;

// Each shot's own clock start, in seconds from the play press. A shot can start before it is seen
// (it plays inside the previous one, through a keyhole, a stamp, a window or a light).
export const T = {
  open: 0,
  deer: 7.9,
  stamps: 12.59,
  fish: 16.2,
  home: 21.74,
  drive: 25.19,
  city: 28.69,
  bus: 32.0,
  subway: 36.78,
  times: 41.36,
  night: 45.95,
  wall: 50.52,
  bar: 55.06,
  bridge: 57.36,
  card: 59.66,
  car: 60.8,
  midtown: 64.23,
  radio: 67.07,
  dinner: 70.48,
  aerial: 73.35,
};

export const END = FILM / FPS;
export const f = (s: number) => Math.round(s * FPS);
