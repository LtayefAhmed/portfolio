// A neutral picture for the network-scanning internship: hosts on a subnet, the ones answering lit,
// and a sweep passing over them. No real data.
const hosts = Array.from({ length: 24 }, (_, i) => ({ x: 26 + (i % 8) * 36, y: 26 + Math.floor(i / 8) * 36, up: [1, 4, 6, 9, 13, 14, 18, 21].includes(i) }));

export function ScanArt() {
  return (
    <svg viewBox="0 0 300 150" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sweep" x1="0" x2="1">
          <stop offset="0" stopColor="var(--verified)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--verified)" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <rect width="300" height="150" fill="var(--ink-deep)" />
      {hosts.map((h, i) =>
        h.up ? (
          <g key={i}>
            <line x1="150" y1="138" x2={h.x} y2={h.y} stroke="var(--verified)" strokeOpacity="0.22" />
            <rect x={h.x - 5} y={h.y - 5} width="10" height="10" rx="2" fill="var(--verified)" />
          </g>
        ) : (
          <rect key={i} x={h.x - 4} y={h.y - 4} width="8" height="8" rx="2" fill="none" stroke="var(--line)" />
        ),
      )}
      <rect className="scan-sweep" x="0" y="0" width="70" height="150" fill="url(#sweep)" />
      <circle cx="150" cy="138" r="5" fill="var(--text)" />
    </svg>
  );
}
