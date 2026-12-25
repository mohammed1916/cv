const css = `
.ov1669-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1669-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1669-st { opacity: 0; animation: ov1669-fade 12s linear infinite; }
.ov1669-st1 { animation-delay: 3s; }
.ov1669-st2 { animation-delay: 6s; }
.ov1669-st3 { animation-delay: 9s; }
@keyframes ov1669-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1669-n { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1669-hi { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.8; }
.ov1669-gone { fill: none; stroke: var(--border); stroke-dasharray: 4 3; opacity: .6; }
.ov1669-ar { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov1669-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1669-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1669-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1669-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1669-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1669-st { animation: none; opacity: 0; }
  .ov1669-st3 { opacity: 1; }
}
`

const Row = ({ y, x0, vals, hi = [], gone = [], tag }) => vals.map((v, i) => (
  <g key={tag + i}>
    <rect className={hi.includes(i) ? 'ov1669-hi' : gone.includes(i) ? 'ov1669-gone' : 'ov1669-n'} x={x0 + i * 56} y={y} width={44} height={36} rx={6} />
    <text className="ov1669-tx" x={x0 + i * 56 + 22} y={y + 18}>{v}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1669-root" role="img" aria-label="Replace nodes 2 to 3 of list1 with list2, then reconnect the tail.">
      <style>{css}</style>
      <svg viewBox="0 0 300 200" aria-hidden="true">
        <defs>
          <marker id="ov1669-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--text-dim)" />
          </marker>
        </defs>
        <g className="ov1669-st ov1669-st0">
          <Row tag="a" y={30} x0={16} vals={[7, 4, 9, 2, 5]} />
          <text className="ov1669-cap" x={150} y={100}>list1 = 7 4 9 2 5, replace nodes 2 to 3</text>
          <text className="ov1669-cap" x={150} y={116}>with list2 = 8 6</text>
        </g>
        <g className="ov1669-st ov1669-st1">
          <Row tag="b" y={30} x0={16} vals={[7, 4, 9, 2, 5]} hi={[0, 2]} gone={[1, 2]} />
          <text className="ov1669-lb" x={38} y={80}>left</text>
          <text className="ov1669-lb" x={150} y={80}>removed block</text>
          <text className="ov1669-cap" x={150} y={110}>left = node 1 (value 7). Nodes 2 and 3 will be cut.</text>
          <text className="ov1669-cap" x={150} y={126}>right = node 3 (value 9), so right.next is value 2.</text>
        </g>
        <g className="ov1669-st ov1669-st2">
          <Row tag="c" y={30} x0={16} vals={[7, 4, 9, 2, 5]} gone={[1, 2]} />
          <Row tag="d" y={80} x0={72} vals={[8, 6]} hi={[1]} />
          <text className="ov1669-lb" x={150} y={140}>list2 runs 8 to 6; its tail is 6</text>
          <text className="ov1669-cap" x={150} y={164}>Step: link left to 8, then 6 to right.next (value 2).</text>
        </g>
        <g className="ov1669-st ov1669-st3">
          <Row tag="e" y={36} x0={16} vals={[7, 8, 6, 2, 5]} hi={[1, 2]} />
          <text className="ov1669-cap" x={150} y={110}>Merged list: 7 8 6 2 5</text>
          <text className="ov1669-cap" x={150} y={128}>Goal reached: list2 sits exactly where the cut was.</text>
        </g>
      </svg>
      <p className="ov1669-goal"><b>Goal:</b> cut nodes a to b out of list1 and splice list2 into the gap.</p>
    </div>
  )
}
