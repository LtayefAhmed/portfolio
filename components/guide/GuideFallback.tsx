import { CAMERA_Z, CORE, FOV, RING, RING_TILT, icoFaces, icoVertices } from "./shape";

type V = [number, number, number];

const SIZE = 240;
const half = SIZE / 2;
const unit = half / (CAMERA_Z * Math.tan(((FOV / 2) * Math.PI) / 180));

function rotate([x, y, z]: V, ax: number, ay: number): V {
  const cy = Math.cos(ay), sy = Math.sin(ay);
  const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
  const cx = Math.cos(ax), sx = Math.sin(ax);
  return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
}

const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: V): V => {
  const l = Math.hypot(...a);
  return [a[0] / l, a[1] / l, a[2] / l];
};

const light = norm([0.45, 0.6, 0.9]);
const verts = icoVertices.map((v) => rotate(norm(v).map((c) => c * CORE) as V, 0.42, 0.5));

// Visible faces of the core, flat-shaded like the 3D version, drawn back to front.
const faces = icoFaces
  .map((f) => {
    const [a, b, c] = f.map((i) => verts[i]);
    let n = norm(cross(sub(b, a), sub(c, a)));
    const centre: V = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3];
    if (dot(n, centre) < 0) n = [-n[0], -n[1], -n[2]];
    return { pts: [a, b, c], n, z: centre[2] };
  })
  .filter((f) => f.n[2] > 0)
  .sort((p, q) => p.z - q.z)
  .map((f) => ({
    d: f.pts.map((p) => `${(half + p[0] * unit).toFixed(1)},${(half - p[1] * unit).toFixed(1)}`).join(" "),
    shade: 0.35 + 0.65 * Math.max(0, dot(f.n, light)),
  }));

const rx = RING * unit;
const ry = RING * unit * Math.cos(RING_TILT);

// The reviewer drawn as a still image: shown on phones, with reduced motion, and until the 3D scene loads.
export function GuideFallback() {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="guide-fallback absolute inset-0 h-full w-full" aria-hidden="true">
      <g transform={`rotate(-12 ${half} ${half})`}>
        <path
          d={`M${half - rx},${half} A${rx},${ry} 0 0 1 ${half + rx},${half}`}
          fill="none"
          stroke="var(--muted)"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
      </g>
      {faces.map((f) => (
        <polygon
          key={f.d}
          points={f.d}
          fill="var(--verified)"
          fillOpacity={f.shade.toFixed(2)}
          stroke="var(--ink)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      ))}
      <g transform={`rotate(-12 ${half} ${half})`}>
        <path
          d={`M${half - rx},${half} A${rx},${ry} 0 0 0 ${half + rx},${half}`}
          fill="none"
          stroke="var(--muted)"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
