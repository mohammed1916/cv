const css = `
.ov1704-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1704-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1704-st { opacity: 0; animation: ov1704-fade 12s linear infinite; }
.ov1704-st1 { animation-delay: 3s; }
.ov1704-st2 { animation-delay: 6s; }
.ov1704-st3 { animation-delay: 9s; }
@keyframes ov1704-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1704-ch { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1704-vow { fill: var(--primary); fill-opacity: .45; stroke: var(--primary); stroke-width: 1.4; }
.ov1704-half { fill: none; stroke: var(--text-dim); stroke-width: 1.4; stroke-dasharray: 5 3; }
.ov1704-tx { fill: var(--text); font: 700 14px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1704-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1704-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1704-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1704-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1704-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1704-st { animation: none; opacity: 0; }
  .ov1704-st3 { opacity: 1; }
}
`

// s = "aeiboxou" (8 letters). Halves: "aeib" and "oxou". Vowels in the left half: a, e, i. Right half: o, o, u.
const s = 'aeiboxou'.split('')
const VOW = 'aeiou'
const Str = ({ hi = () => false }) => s.map((c, i) => (
  <g key={i}>
    <rect className={hi(i, c) ? 'ov1704-vow' : 'ov1704-ch'} x={14 + i * 37} y={34} width={32} height={34} rx={6} />
    <text className="ov1704-tx" x={30 + i * 37} y={51}>{c}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1704-root" role="img" aria-label="Split the string into two halves and count vowels in each; the halves are alike when the counts match.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <line className="ov1704-half" x1={160} y1={22} x2={160} y2={80} />
        <g className="ov1704-st ov1704-st0">
          <Str />
          <text className="ov1704-lb" x={90} y={16}>left half</text>
          <text className="ov1704-lb" x={230} y={16}>right half</text>
          <text className="ov1704-cap" x={160} y={116}>Count vowels (a, e, i, o, u) on each side.</text>
          <text className="ov1704-cap" x={160} y={134}>Equal counts mean the two halves are alike.</text>
        </g>
        <g className="ov1704-st ov1704-st1">
          <Str hi={(i, c) => i < 4 && VOW.includes(c)} />
          <text className="ov1704-lb" x={90} y={16}>left half</text>
          <text className="ov1704-cap" x={160} y={116}>Left half "aeib": a, e, i are vowels. Count 3.</text>
        </g>
        <g className="ov1704-st ov1704-st2">
          <Str hi={(i, c) => VOW.includes(c)} />
          <text className="ov1704-cap" x={160} y={116}>Right half "oxou": o, o, u are vowels. Count 3.</text>
          <text className="ov1704-cap" x={160} y={134}>Both halves have 3 vowels.</text>
        </g>
        <g className="ov1704-st ov1704-st3">
          <Str hi={(i, c) => VOW.includes(c)} />
          <text className="ov1704-big" x={160} y={100}>true</text>
          <text className="ov1704-cap" x={160} y={124}>Goal: return whether the vowel counts of the two halves match.</text>
        </g>
      </svg>
      <p className="ov1704-goal"><b>Goal:</b> decide whether the first half and the second half contain the same number of vowels.</p>
    </div>
  )
}
