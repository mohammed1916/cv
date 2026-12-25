const css = `
.ov1670-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1670-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1670-st { opacity: 0; animation: ov1670-fade 12s linear infinite; }
.ov1670-st1 { animation-delay: 3s; }
.ov1670-st2 { animation-delay: 6s; }
.ov1670-st3 { animation-delay: 9s; }
@keyframes ov1670-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1670-box { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1670-hot { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.8; }
.ov1670-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1670-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1670-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; }
.ov1670-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1670-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1670-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1670-st { animation: none; opacity: 0; }
  .ov1670-st3 { opacity: 1; }
}
`

const Cells = ({ x, y, vals, hot = -1 }) => vals.map((v, i) => (
  <g key={`${x}-${i}`}>
    <rect className={i === hot ? 'ov1670-hot' : 'ov1670-cell'} x={x + i * 34} y={y} width={30} height={30} rx={4} />
    <text className="ov1670-tx" x={x + i * 34 + 15} y={y + 15}>{v}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1670-root" role="img" aria-label="A queue split into a front half and a back half that rebalance after each operation.">
      <style>{css}</style>
      <svg viewBox="0 0 320 210" aria-hidden="true">
        <text className="ov1670-lb" x={90} y={18}>front half</text>
        <text className="ov1670-lb" x={240} y={18}>back half</text>
        <rect className="ov1670-box" x={10} y={26} width={160} height={58} rx={8} />
        <rect className="ov1670-box" x={180} y={26} width={130} height={58} rx={8} />
        <g className="ov1670-st ov1670-st0">
          <text className="ov1670-cap" x={160} y={110}>Start empty. Front holds floor(n / 2) values.</text>
          <text className="ov1670-cap" x={160} y={128}>Operation 1: pushBack 5 goes to the back.</text>
          <Cells x={196} y={36} vals={[5]} hot={0} />
        </g>
        <g className="ov1670-st ov1670-st1">
          <Cells x={24} y={36} vals={[7]} hot={0} />
          <Cells x={196} y={36} vals={[5]} />
          <text className="ov1670-cap" x={160} y={110}>Operation 2: pushMiddle 7 joins the end of the front.</text>
          <text className="ov1670-cap" x={160} y={128}>n = 2, so the front keeps 1 value and the back keeps 1.</text>
        </g>
        <g className="ov1670-st ov1670-st2">
          <text className="ov1670-cap" x={160} y={110}>Operation 3: pushFront 2. Now n = 3, target front = 1.</text>
          <text className="ov1670-cap" x={160} y={128}>Rebalance moves the front's last value 7 into the back's front.</text>
          <Cells x={24} y={36} vals={[2]} hot={0} />
          <Cells x={196} y={36} vals={[7, 5]} hot={0} />
        </g>
        <g className="ov1670-st ov1670-st3">
          <Cells x={24} y={36} vals={[2]} />
          <Cells x={196} y={36} vals={[7, 5]} hot={0} />
          <text className="ov1670-cap" x={160} y={110}>Operation 4: popMiddle with n odd takes the back's front, 7.</text>
          <text className="ov1670-cap" x={160} y={128}>Goal: every front, middle and back operation stays O(1).</text>
          <text className="ov1670-cap" x={160} y={146}>Result so far: [7]</text>
        </g>
      </svg>
      <p className="ov1670-goal"><b>Goal:</b> support pushFront, pushMiddle, pushBack, popFront, popMiddle and popBack in constant time each.</p>
    </div>
  )
}
