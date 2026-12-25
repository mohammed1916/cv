const css = `
.ov1737-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1737-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1737-st { opacity: 0; animation: ov1737-fade 12s linear infinite; }
.ov1737-st1 { animation-delay: 3s; }
.ov1737-st2 { animation-delay: 6s; }
.ov1737-st3 { animation-delay: 9s; }
@keyframes ov1737-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1737-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1737-bad { fill: var(--primary); fill-opacity: .45; stroke: var(--primary); stroke-width: 1.8; }
.ov1737-line { stroke: var(--text-dim); stroke-width: 1.6; stroke-dasharray: 5 3; }
.ov1737-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1737-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: start; dominant-baseline: middle; }
.ov1737-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1737-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1737-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1737-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1737-st { animation: none; opacity: 0; }
  .ov1737-st3 { opacity: 1; }
}
`

// a = "bd", b = "ac". Pick a boundary letter x: every letter of one string goes below x and the other above.
// Option "a below, b above" with boundary c: a's letter d is above c (1 change), b's letter a is below c (1 change). Total 2.
const A = ['b', 'd']
const B = ['a', 'c']
const Row = ({ label, letters, y, cls = () => 'ov1737-c' }) => (
  <g>
    <text className="ov1737-lb" x={8} y={y + 14}>{label}</text>
    {letters.map((c, i) => (
      <g key={i}>
        <rect className={cls(i)} x={70 + i * 50} y={y} width={40} height={28} rx={6} />
        <text className="ov1737-tx" x={90 + i * 50} y={y + 14}>{c}</text>
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1737-root" role="img" aria-label="Try each boundary letter; count the letters of each string that fall on the wrong side, and keep the smallest total.">
      <style>{css}</style>
      <svg viewBox="0 0 320 160" aria-hidden="true">
        <g className="ov1737-st ov1737-st0">
          <Row label="a" letters={A} y={20} />
          <Row label="b" letters={B} y={70} />
          <text className="ov1737-cap" x={160} y={130}>Make all of one string below a letter, and all of the other above.</text>
        </g>
        <g className="ov1737-st ov1737-st1">
          <Row label="a" letters={A} y={20} cls={() => 'ov1737-c'} />
          <Row label="b" letters={B} y={70} cls={() => 'ov1737-c'} />
          <line className="ov1737-line" x1={160} y1={12} x2={160} y2={108} />
          <text className="ov1737-cap" x={160} y={130}>Boundary at b: 3 letters are on the wrong side.</text>
        </g>
        <g className="ov1737-st ov1737-st2">
          <Row label="a" letters={A} y={20} cls={i => (i === 1 ? 'ov1737-bad' : 'ov1737-c')} />
          <Row label="b" letters={B} y={70} cls={i => (i === 0 ? 'ov1737-bad' : 'ov1737-c')} />
          <line className="ov1737-line" x1={210} y1={12} x2={210} y2={108} />
          <text className="ov1737-cap" x={160} y={130}>Boundary c: d in a and a in b are wrong. Cost 2.</text>
        </g>
        <g className="ov1737-st ov1737-st3">
          <text className="ov1737-big" x={160} y={96}>answer 2</text>
          <text className="ov1737-cap" x={160} y={124}>Goal: fewest letter changes so one string is entirely below the other.</text>
        </g>
      </svg>
      <p className="ov1737-goal"><b>Goal:</b> change the fewest characters so every letter of a sits below every letter of b, or the reverse.</p>
    </div>
  )
}
