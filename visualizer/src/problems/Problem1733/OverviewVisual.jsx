const css = `
.ov1733-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1733-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1733-st { opacity: 0; animation: ov1733-fade 12s linear infinite; }
.ov1733-st1 { animation-delay: 3s; }
.ov1733-st2 { animation-delay: 6s; }
.ov1733-st3 { animation-delay: 9s; }
@keyframes ov1733-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1733-u { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1733-need { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.8; }
.ov1733-edge { stroke: var(--border); stroke-width: 2; }
.ov1733-bad { stroke: var(--text-dim); stroke-width: 2.4; stroke-dasharray: 5 3; }
.ov1733-ok { stroke: var(--primary); stroke-width: 2.4; }
.ov1733-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1733-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1733-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1733-big { fill: var(--text); font: 700 22px system-ui, sans-serif; text-anchor: middle; }
.ov1733-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1733-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1733-st { animation: none; opacity: 0; }
  .ov1733-st3 { opacity: 1; }
}
`

// Users 1, 2, 3 know languages: user 1 {1}, user 2 {2}, user 3 {1, 2}. Friendships: (1, 2) and (2, 3).
// (1, 2) share no language, so one of them must learn a language the other knows. Teaching 2 to user 1 is enough.
const P = { 1: [60, 60], 2: [160, 110], 3: [260, 60] }
const Net = ({ bad = false, cls = () => 'ov1733-u', teach = false }) => (
  <g>
    <line className={bad ? 'ov1733-bad' : 'ov1733-ok'} x1={P[1][0]} y1={P[1][1]} x2={P[2][0]} y2={P[2][1]} />
    <line className="ov1733-ok" x1={P[2][0]} y1={P[2][1]} x2={P[3][0]} y2={P[3][1]} />
    {[1, 2, 3].map(k => (
      <g key={k}>
        <circle className={cls(k)} cx={P[k][0]} cy={P[k][1]} r={18} />
        <text className="ov1733-tx" x={P[k][0]} y={P[k][1]}>{`u${k}`}</text>
      </g>
    ))}
    {teach && <text className="ov1733-lb" x={60} y={92}>now knows 2</text>}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1733-root" role="img" aria-label="Find friendships where the two people share no language, then teach one language to the fewest people that covers them all.">
      <style>{css}</style>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <g className="ov1733-st ov1733-st0">
          <Net />
          <text className="ov1733-cap" x={160} y={142}>Friendships: u1-u2 and u2-u3.</text>
        </g>
        <g className="ov1733-st ov1733-st1">
          <Net bad cls={k => (k === 1 || k === 2 ? 'ov1733-need' : 'ov1733-u')} />
          <text className="ov1733-cap" x={160} y={142}>u1 knows {'{1}'}, u2 knows {'{2}'}: no shared language.</text>
        </g>
        <g className="ov1733-st ov1733-st2">
          <Net cls={k => (k === 1 ? 'ov1733-need' : 'ov1733-u')} teach />
          <text className="ov1733-cap" x={160} y={142}>Teach u1 language 2: now u1-u2 share it.</text>
        </g>
        <g className="ov1733-st ov1733-st3">
          <text className="ov1733-big" x={160} y={70}>answer 1</text>
          <text className="ov1733-cap" x={160} y={142}>Goal: fewest people taught one language to connect all friends.</text>
        </g>
      </svg>
      <p className="ov1733-goal"><b>Goal:</b> teach a single language to the fewest users so every friendship has a shared language.</p>
    </div>
  )
}
