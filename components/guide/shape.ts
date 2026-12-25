// Shared geometry for the reviewer object, used by the 3D scene and its static SVG version.
export const PHI = (1 + Math.sqrt(5)) / 2;

export const icoVertices: [number, number, number][] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];

export const icoFaces: [number, number, number][] = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

// Sizes in scene units. The camera sees about 2.05 units above and below the centre, so the ring
// stays inside the canvas whichever way the object turns.
export const CORE = 0.85;
export const SHELL = 1.15;
export const RING = 1.45;
export const RING_TILT = 1.25;
export const CAMERA_Z = 6.5;
export const FOV = 35;
