// Overview visual for Problem 3811: count cut points where consecutive block XORs alternate between two targets, using a prefix table.
const GOAL = 'Count cut points where consecutive block XORs alternate between two targets'

const PX = [0, 3, 5, 6, 2]

export default function OverviewVisual() {
  return (
    <div className="ov3811" role="img" aria-label={GOAL}>
      <style>{`
.ov3811{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3811 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3811 .cell{fill:var(--surface);stroke:var(--border)}
.ov3811 .cut{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3811-cut 8s steps(1,end) infinite}
@keyframes ov3811-cut{0%{transform:translateX(0)}50%{transform:translateX(160px)}100%{transform:translateX(0)}}
.ov3811 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3811 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3811 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3811 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3811 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Prefix XOR values; a cut's block XOR is the difference of two prefix values</text>
        {PX.map((p, i) => (
          <g key={i}>
            <rect className="cell" x={30 + i * 80} y="40" width="60" height="36" rx="6" />
            <text className="txt" x={60 + i * 80} y="58">{p}</text>
          </g>
        ))}
        <line className="cut" x1="30" y1="32" x2="30" y2="84" />
        <text className="lbl" x="220" y="108">Consecutive block XORs must alternate between the two targets</text>
        <text className="lbl" x="220" y="132">Count valid cut points with a prefix table of counts</text>
      </svg>
      <div className="cap">The cut slides across the prefix values; each position checks the alternation with a stored count.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
