import type { Diagram as DiagramSpec, DiagramNode } from "@/content/diagrams";
import type { State } from "@/content/projects";

const stateColour: Record<State, string> = {
  verified: "var(--verified)",
  uncertain: "var(--uncertain)",
  human: "var(--human)",
  record: "var(--muted)",
};

function centre(n: DiagramNode) {
  return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
}

// Point where the line from the centre of `n` in direction (dx, dy) leaves its box.
function exit(n: DiagramNode, dx: number, dy: number, gap = 0) {
  const c = centre(n);
  const t = Math.min(Math.abs(n.w / 2 / (dx || 1e-9)), Math.abs(n.h / 2 / (dy || 1e-9)));
  const len = Math.hypot(dx, dy) || 1;
  return { x: c.x + dx * t + (dx / len) * gap, y: c.y + dy * t + (dy / len) * gap };
}

export function Diagram({ spec, idPrefix }: { spec: DiagramSpec; idPrefix: string }) {
  const byId = new Map(spec.nodes.map((n) => [n.id, n]));
  const arrow = `${idPrefix}-arrow`;

  return (
    <svg viewBox="0 0 1000 500" role="img" aria-label={spec.title} className="block h-auto w-full bg-ink">
      <defs>
        <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--muted)" />
        </marker>
        <pattern id={`${idPrefix}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--line)" strokeWidth="0.5" opacity="0.6" />
        </pattern>
      </defs>
      <rect width="1000" height="500" fill={`url(#${idPrefix}-grid)`} />

      {spec.edges.map((e) => {
        const a = byId.get(e.from)!;
        const b = byId.get(e.to)!;
        const ca = centre(a);
        const cb = centre(b);
        const dx = cb.x - ca.x;
        const dy = cb.y - ca.y;
        const p1 = exit(a, dx, dy, 2);
        const p2 = exit(b, -dx, -dy, 4);
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        const labelWidth = e.label ? e.label.length * 7 + 14 : 0;
        return (
          <g key={`${e.from}-${e.to}`}>
            <line
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="var(--muted)"
              strokeWidth="1.4"
              strokeDasharray={e.dashed ? "5 5" : undefined}
              markerEnd={`url(#${arrow})`}
            />
            {e.label && (
              <g>
                <rect x={mx - labelWidth / 2} y={my - 11} width={labelWidth} height={22} fill="var(--ink)" />
                <text x={mx} y={my + 4.5} textAnchor="middle" fontSize="13" fill="var(--muted)" className="font-display">
                  {e.label}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {spec.nodes.map((n) => {
        const stroke = n.state ? stateColour[n.state] : "var(--line)";
        const c = centre(n);
        const hasSub = Boolean(n.sub);
        return (
          <g key={n.id}>
            <rect
              x={n.x}
              y={n.y}
              width={n.w}
              height={n.h}
              rx={n.kind === "store" ? 10 : 2}
              fill={n.kind === "group" ? "none" : "var(--surface)"}
              stroke={stroke}
              strokeWidth={n.state ? 2 : 1.2}
              strokeDasharray={n.kind === "group" ? "6 5" : undefined}
            />
            {n.state && <rect x={n.x + 10} y={n.y + 10} width="9" height="9" fill={stroke} />}
            <text
              x={c.x}
              y={hasSub ? c.y - 3 : c.y + 6}
              textAnchor="middle"
              fontSize="17"
              fontWeight="600"
              fill="var(--text)"
              className="font-display"
            >
              {n.label}
            </text>
            {n.sub && (
              <text x={c.x} y={c.y + 18} textAnchor="middle" fontSize="13" fill="var(--muted)" className="font-display">
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
