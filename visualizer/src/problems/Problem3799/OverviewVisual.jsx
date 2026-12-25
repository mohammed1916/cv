// Overview visual for Problem 3799: choose four distinct words whose first and last letters meet at the four corners of a square.
const GOAL = 'Pick four distinct words whose first and last letters fill the four corners of a square'

export default function OverviewVisual() {
  return (
    <div className="ov3799" role="img" aria-label={GOAL}>
      <style>{`
.ov3799{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3799 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3799 .cell{fill:var(--surface);stroke:var(--border)}
.ov3799 .corner{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3799 .edge{stroke:var(--primary);stroke-width:2;stroke-dasharray:90;stroke-dashoffset:90;animation:ov3799-edge 8s ease-in-out infinite}
@keyframes ov3799-edge{0%,15%{stroke-dashoffset:90}45%,100%{stroke-dashoffset:0}}
.ov3799 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3799 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3799 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3799 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3799 *{animation:none!important}.ov3799 .edge{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 170" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each word links its first letter to its last; the four links must close a square</text>
        <line className="edge" x1="130" y1="60" x2="310" y2="60" />
        <line className="edge" x1="130" y1="60" x2="130" y2="130" style={{ animationDelay: '1s' }} />
        <line className="edge" x1="310" y1="60" x2="310" y2="130" style={{ animationDelay: '2s' }} />
        <line className="edge" x1="130" y1="130" x2="310" y2="130" style={{ animationDelay: '3s' }} />
        {[['a', 130, 60], ['b', 310, 60], ['c', 130, 130], ['d', 310, 130]].map(([l, x, y]) => (
          <g key={l}>
            <circle className="corner" cx={x} cy={y} r="16" />
            <text className="txt" x={x} y={y}>{l}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="162">Corners a, b, c, d; the four words are distinct and each pairs two corners</text>
      </svg>
      <div className="cap">Each word is an edge between two letters; a square needs four edges around four corners.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
