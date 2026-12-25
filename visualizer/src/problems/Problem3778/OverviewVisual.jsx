// Overview visual for Problem 3778: Dijkstra over two layers per node, one before and one after an edge is waived; the cheaper final layer wins.
const GOAL = 'Run Dijkstra on two layers per node, before and after one edge is waived'

export default function OverviewVisual() {
  return (
    <div className="ov3778" role="img" aria-label={GOAL}>
      <style>{`
.ov3778{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3778 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3778 .node{fill:var(--surface);stroke:var(--border)}
.ov3778 .lay2{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3778 .edge{stroke:var(--text-dim);stroke-width:1.5}
.ov3778 .waive{stroke:var(--primary);stroke-width:2;stroke-dasharray:5 3;animation:ov3778-w 8s steps(1,end) infinite}
@keyframes ov3778-w{0%,40%{opacity:.3}45%,100%{opacity:1}}
.ov3778 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3778 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3778 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3778 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3778 *{animation:none!important}.ov3778 .waive{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Top layer: no waiver used yet. Bottom layer: the waiver is spent</text>
        <line className="edge" x1="70" y1="60" x2="190" y2="60" />
        <line className="waive" x1="190" y1="60" x2="250" y2="60" />
        <line className="edge" x1="250" y1="60" x2="370" y2="60" />
        <circle className="node" cx="60" cy="60" r="18" /><text className="txt" x="60" y="60">s</text>
        <circle className="node" cx="380" cy="60" r="18" /><text className="txt" x="380" y="60">t</text>
        <circle className="lay2" cx="200" cy="112" r="16" /><text className="txt" x="200" y="112">v</text>
        <circle className="lay2" cx="260" cy="112" r="16" /><text className="txt" x="260" y="112">u</text>
        <text className="lbl" x="220" y="144">Crossing the waived edge moves to the lower layer at no cost</text>
        <text className="lbl" x="220" y="158">Answer: the cheaper of the two layers at t</text>
      </svg>
      <div className="cap">Each node exists twice; crossing the waived edge switches layers at no cost.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
