/**
 * Scanner layout for the hero image (public/images/hero.webp, 895×1120).
 * Coordinates are in image pixels. If you replace the hero photo, update
 * these points so the scanner overlay lands on the new face.
 */
export const IMG_W = 895;
export const IMG_H = 1120;

// The face mesh lives in face-mesh.ts (generated).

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
