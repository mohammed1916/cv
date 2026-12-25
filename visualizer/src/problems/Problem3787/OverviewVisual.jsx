// Overview visual for Problem 3787: two breadth-first searches find a farthest pair in a tree; the second search starts from the node found by the first.
const GOAL = 'Two breadth-first searches locate the two ends of a tree diameter'

export default function OverviewVisual() {
  return (
    <div className="ov3787" role="img" aria-label={GOAL}>
      <style>{`
.ov3787{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3787 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3787 .node{fill:var(--surface);stroke:var(--border)}
.ov3787 .far{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3787 .edge{stroke:var(--text-dim);stroke-width:1.5}
.ov3787 .ring{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3787-ring 8s steps(1,end) infinite;opacity:0}
.ov3787 .r1{animation-delay:0s}.ov3787 .r2{animation-delay:4s}
@keyframes ov3787-ring{0%{opacity:0}5%,40%{opacity:1}45%,100%{opacity:0}}
.ov3787 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3787 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3787 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3787 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3787 *{animation:none!important}.ov3787 .ring{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Search 1 from any node finds the farthest node; search 2 from there gives the diameter</text>
        <line className="edge" x1="60" y1="70" x2="150" y2="40" />
        <line className="edge" x1="150" y1="40" x2="240" y2="70" />
        <line className="edge" x1="240" y1="70" x2="330" y2="40" />
        <line className="edge" x1="240" y1="70" x2="240" y2="130" />
        <circle className="node" cx="60" cy="70" r="16" /><text className="txt" x="60" y="70">s</text>
        <circle className="node" cx="150" cy="40" r="16" /><text className="txt" x="150" y="40">m</text>
        <circle className="node" cx="240" cy="70" r="16" /><text className="txt" x="240" y="70">p</text>
        <circle className="far" cx="330" cy="40" r="16" /><text className="txt" x="330" y="40">x</text>
        <circle className="node" cx="240" cy="130" r="16" /><text className="txt" x="240" y="130">q</text>
        <circle className="ring r1" cx="60" cy="70" r="22" />
        <circle className="ring r2" cx="330" cy="40" r="22" />
        <text className="lbl" x="220" y="152">Start at s, reach x; search again from x for the longest path</text>
      </svg>
      <div className="cap">The first search finds one end of a longest path; the second finds the other end.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
