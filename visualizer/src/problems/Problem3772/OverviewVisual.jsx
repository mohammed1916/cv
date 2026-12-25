// Overview visual for Problem 3772: root the tree at each node; a child subtree joins only when its best connected score is positive.
const GOAL = 'Root the tree at each node and attach a child subtree only when its score is positive'

export default function OverviewVisual() {
  return (
    <div className="ov3772" role="img" aria-label={GOAL}>
      <style>{`
.ov3772{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3772 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3772 .node{fill:var(--surface);stroke:var(--border)}
.ov3772 .keep{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3772 .edge{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.ov3772 .drop{stroke:var(--text-dim);stroke-dasharray:4 3;opacity:.5}
.ov3772 .pulse{animation:ov3772-pulse 7s steps(1,end) infinite}
@keyframes ov3772-pulse{0%,50%{opacity:1}55%,100%{opacity:.5}}
.ov3772 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3772 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3772 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3772 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3772 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Root at node A; a child kept only if its subtree score is positive</text>
        <line className="edge" x1="220" y1="40" x2="110" y2="90" />
        <line className="edge drop" x1="220" y1="40" x2="330" y2="90" />
        <g className="pulse">
          <circle className="node keep" cx="220" cy="40" r="18" />
          <text className="txt" x="220" y="40">A</text>
          <circle className="node keep" cx="110" cy="100" r="18" />
          <text className="txt" x="110" y="100">B</text>
        </g>
        <circle className="node" cx="330" cy="100" r="18" />
        <text className="txt" x="330" y="100">C</text>
        <text className="lbl" x="220" y="136">B's subtree scores positive and joins; C's scores negative and is cut</text>
        <text className="lbl" x="220" y="154">Repeat from each root and keep the best total</text>
      </svg>
      <div className="cap">Each child joins the component only when its best connected score adds value.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
