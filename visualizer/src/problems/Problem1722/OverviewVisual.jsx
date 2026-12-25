const css = `
.ov1722-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1722-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1722-st { opacity: 0; animation: ov1722-fade 12s linear infinite; }
.ov1722-st1 { animation-delay: 3s; }
.ov1722-st2 { animation-delay: 6s; }
.ov1722-st3 { animation-delay: 9s; }
@keyframes ov1722-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1722-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1722-ok { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.4; }
.ov1722-bad { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; stroke-width: 1.4; }
.ov1722-grp { fill: none; stroke: var(--primary); stroke-width: 1.6; }
.ov1722-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1722-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1722-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1722-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1722-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1722-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1722-st { animation: none; opacity: 0; }
  .ov1722-st3 { opacity: 1; }
}
`

// source = [1, 2, 3, 4], target = [2, 1, 4, 5], allowed swaps: (0, 1) and (2, 3).
// Each swap group can be rearranged freely. Count the target values in each group that the source can cover.
const src = [1, 2, 3, 4]
const tgt = [2, 1, 4, 5]
const X = i => 40 + i * 70
const Row = ({ label, vals, y, cls = () => 'ov1722-cell' }) => (
  <g>
    <text className="ov1722-lb" x={8} y={y + 14} style={{ textAnchor: 'start' }}>{label}</text>
    {vals.map((v, i) => (
      <g key={i}>
        <rect className={cls(i)} x={X(i) - 20} y={y} width={40} height={28} rx={6} />
        <text className="ov1722-tx" x={X(i)} y={y + 14}>{v}</text>
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1722-root" role="img" aria-label="Group positions joined by allowed swaps. Inside each group, match source values to target values and count the ones that cannot match.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1722-st ov1722-st0">
          <Row label="src" vals={src} y={20} />
          <Row label="tgt" vals={tgt} y={62} />
          <text className="ov1722-cap" x={160} y={120}>Allowed swaps: (0, 1) and (2, 3) form two groups.</text>
          <text className="ov1722-cap" x={160} y={138}>Inside a group, source values can be reordered freely.</text>
        </g>
        <g className="ov1722-st ov1722-st1">
          <Row label="src" vals={src} y={20} cls={i => (i < 2 ? 'ov1722-ok' : 'ov1722-cell')} />
          <Row label="tgt" vals={tgt} y={62} cls={i => (i < 2 ? 'ov1722-ok' : 'ov1722-cell')} />
          <text className="ov1722-cap" x={160} y={120}>Group {'{0,1}'}: {'{1, 2}'} covers {'{2, 1}'}. 0 mismatches.</text>
        </g>
        <g className="ov1722-st ov1722-st2">
          <Row label="src" vals={src} y={20} cls={i => (i >= 2 ? 'ov1722-ok' : 'ov1722-cell')} />
          <Row label="tgt" vals={tgt} y={62} cls={i => (i === 2 ? 'ov1722-ok' : i === 3 ? 'ov1722-bad' : 'ov1722-cell')} />
          <text className="ov1722-cap" x={160} y={120}>Group {'{2,3}'}: source {'{3, 4}'} covers target value 4 only.</text>
          <text className="ov1722-cap" x={160} y={138}>Target 5 has no match, so 1 mismatch.</text>
        </g>
        <g className="ov1722-st ov1722-st3">
          <text className="ov1722-big" x={160} y={100}>distance = 1</text>
          <text className="ov1722-cap" x={160} y={124}>Goal: fewest mismatched positions after allowed swaps.</text>
        </g>
      </svg>
      <p className="ov1722-goal"><b>Goal:</b> minimise the Hamming distance between source and target after any allowed swaps.</p>
    </div>
  )
}
