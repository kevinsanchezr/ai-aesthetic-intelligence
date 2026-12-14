/**
 * Facial landmarks for the hero image (public/images/hero.webp, 895×1120).
 * Coordinates are in image pixels. If you replace the hero photo, update
 * these points so the scanner overlay lands on the new face.
 */
export const IMG_W = 895;
export const IMG_H = 1120;

export const POINTS: [number, number][] = [
  [448, 232], // 0 forehead top
  [338, 262], // 1 forehead L
  [558, 262], // 2 forehead R
  [292, 350], // 3 brow L outer
  [405, 352], // 4 brow L inner
  [492, 352], // 5 brow R inner
  [604, 350], // 6 brow R outer
  [318, 400], // 7 eye L outer
  [388, 403], // 8 eye L inner
  [508, 403], // 9 eye R inner
  [578, 400], // 10 eye R outer
  [448, 405], // 11 nose bridge
  [448, 492], // 12 nose tip
  [410, 502], // 13 nostril L
  [487, 502], // 14 nostril R
  [318, 488], // 15 cheek L
  [580, 488], // 16 cheek R
  [366, 566], // 17 mouth corner L
  [531, 566], // 18 mouth corner R
  [448, 552], // 19 upper lip
  [448, 610], // 20 lower lip
  [290, 590], // 21 jaw L
  [608, 590], // 22 jaw R
  [448, 690], // 23 chin
  [262, 410], // 24 temple L
  [636, 410], // 25 temple R
  [354, 398], // 26 pupil L
  [540, 398], // 27 pupil R
];

/** Mesh edges (indices into POINTS). */
export const EDGES: [number, number][] = [
  [0, 1], [0, 2], [1, 24], [2, 25], [1, 4], [2, 5], [0, 4], [0, 5], [4, 5],
  [3, 4], [5, 6], [3, 24], [6, 25], [1, 3], [2, 6],
  [3, 7], [6, 10], [4, 8], [5, 9], [7, 26], [26, 8], [9, 27], [27, 10],
  [8, 11], [9, 11], [4, 11], [5, 11], [11, 12], [12, 13], [12, 14], [8, 13], [9, 14],
  [7, 15], [10, 16], [24, 15], [25, 16], [24, 7], [25, 10], [13, 15], [14, 16],
  [15, 17], [16, 18], [13, 19], [14, 19], [13, 17], [14, 18], [17, 19], [18, 19],
  [17, 20], [18, 20], [15, 21], [16, 22], [21, 17], [22, 18],
  [21, 23], [22, 23], [20, 23], [24, 21], [25, 22],
];

/** Face bounding box (image px) for the detection brackets. */
export const FACE_BOX = { x: 236, y: 196, w: 424, h: 528 };

/**
 * Analysis callouts: a point on the face and where its label sits
 * (both in image px). `key` is the translation key for the label,
 * `value` is shown next to it (number, or a translation key).
 */
export const CALLOUTS = [
  { key: 'm2', value: 64, at: [448, 292], label: [318, 168], align: 'left' },
  { key: 'z_lines', value: 'z_mild', at: [600, 426], label: [668, 318], align: 'right' },
  { key: 'm1', value: 72, at: [322, 505], label: [252, 566], align: 'left' },
  { key: 'z_pores', value: 58, at: [470, 470], label: [668, 566], align: 'right' },
] as const;
