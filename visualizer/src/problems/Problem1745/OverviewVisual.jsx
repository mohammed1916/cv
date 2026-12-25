const css = `
.ov1745-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1745-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1745-st { opacity: 0; animation: ov1745-fade 12s linear infinite; }
.ov1745-st1 { animation-delay: 3s; }
.ov1745-st2 { animation-delay: 6s; }
.ov1745-st3 { animation-delay: 9s; }
@keyframes ov1745-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1745-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1745-p { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.5; }
.ov1745-bad { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; stroke-width: 1.4; }
.ov1745-cut { stroke: var(--text); stroke-width: 2.4; }
.ov1745-tx { fill: var(--text); font: 700 15px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1745-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1745-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1745-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1745-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1745-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1745-st { animation: none; opacity: 0; }
  .ov1745-st3 { opacity: 1; }
}
`

// s = "abcba". Cut into three non-empty pieces; each piece must read the same forwards and backwards.
const s = 'abcba'.split('')
const X = i => 26 + i * 54
const Str = ({ cls = () => 'ov1745-c' }) => s.map((c, i) => (
  <g key={i}>
    <rect className={cls(i)} x={X(i) - 22} y={30} width={44} height={40} rx={7} />
    <text className="ov1745-tx" x={X(i)} y={51}>{c}</text>
  </g>
))
const Cut = ({ at }) => <line className="ov1745-cut" x1={at} y1={24} x2={at} y2={76} />

export default function OverviewVisual() {
  return (
    <div className="ov1745-root" role="img" aria-label="Try cut positions a and b; the three pieces must all be palindromes. A palindrome table makes each check a lookup.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1745-st ov1745-st0">
          <Str />
          <text className="ov1745-cap" x={160} y={100}>Can "abcba" split into three palindromes?</text>
          <text className="ov1745-cap" x={160} y={118}>Build a table: which substrings are palindromes.</text>
        </g>
        <g className="ov1745-st ov1745-st1">
          <Str cls={i => (i >= 1 && i <= 2 ? 'ov1745-bad' : 'ov1745-c')} />
          <Cut at={X(0) + 27} />
          <Cut at={X(2) + 27} />
          <text className="ov1745-cap" x={160} y={100}>Cuts after 1 and 2: pieces a | b | cba. "cba" is not a palindrome.</text>
        </g>
        <g className="ov1745-st ov1745-st2">
          <Str cls={i => (i >= 1 && i <= 3 ? 'ov1745-p' : 'ov1745-c')} />
          <Cut at={X(0) + 27} />
          <Cut at={X(3) + 27} />
          <text className="ov1745-cap" x={160} y={100}>Cuts after 1 and 4: pieces a | bcb | a.</text>
          <text className="ov1745-cap" x={160} y={118}>"bcb" is a palindrome, so the split works.</text>
        </g>
        <g className="ov1745-st ov1745-st3">
          <text className="ov1745-big" x={160} y={60}>true</text>
          <text className="ov1745-cap" x={160} y={100}>Goal: can the string be cut into three palindromes?</text>
        </g>
      </svg>
      <p className="ov1745-goal"><b>Goal:</b> decide whether the string splits into three non-empty palindromic pieces.</p>
    </div>
  )
}
