const css = `
.ov1682-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1682-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1682-st { opacity: 0; animation: ov1682-fade 12s linear infinite; }
.ov1682-st1 { animation-delay: 3s; }
.ov1682-st2 { animation-delay: 6s; }
.ov1682-st3 { animation-delay: 9s; }
@keyframes ov1682-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1682-ch { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1682-pair { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1682-mid { fill: none; stroke: var(--border); stroke-dasharray: 4 3; }
.ov1682-arc { fill: none; stroke: var(--primary); stroke-width: 2; }
.ov1682-tx { fill: var(--text); font: 700 15px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1682-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1682-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1682-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1682-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1682-st { animation: none; opacity: 0; }
  .ov1682-st3 { opacity: 1; }
}
`

// s = "abcba". Pick matching pairs from the outside in; each layer's letter must differ from the outer layer.
const s = 'abcba'
const X = i => 30 + i * 56
const Letters = ({ cls = () => 'ov1682-ch', skip = [] }) => s.split('').map((c, i) => (
  !skip.includes(i) && (
    <g key={i}>
      <rect className={cls(i)} x={X(i) - 19} y={44} width={38} height={38} rx={7} />
      <text className="ov1682-tx" x={X(i)} y={63}>{c}</text>
    </g>
  )
))

export default function OverviewVisual() {
  return (
    <div className="ov1682-root" role="img" aria-label="Pair matching letters from the outside in, where each inner pair letter must differ from the pair outside it.">
      <style>{css}</style>
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <g className="ov1682-st ov1682-st0">
          <Letters />
          <text className="ov1682-cap" x={160} y={116}>Build an even palindrome from matching pairs.</text>
          <text className="ov1682-cap" x={160} y={134}>Rule: a pair's letter must differ from the pair outside it.</text>
        </g>
        <g className="ov1682-st ov1682-st1">
          <Letters cls={i => (i === 0 || i === 4 ? 'ov1682-pair' : 'ov1682-ch')} />
          <path className="ov1682-arc" d="M30 40 Q160 0 286 40" />
          <text className="ov1682-cap" x={160} y={116}>Outer pair: a and a. Count 1 pair, layer letter a.</text>
          <text className="ov1682-cap" x={160} y={134}>Now look inside, with the letters strictly inside it.</text>
        </g>
        <g className="ov1682-st ov1682-st2">
          <Letters cls={i => (i === 1 || i === 3 ? 'ov1682-pair' : 'ov1682-mid')} skip={[0, 4]} />
          <path className="ov1682-arc" d="M86 40 Q160 4 230 40" />
          <text className="ov1682-cap" x={160} y={116}>Inner pair: b and b. b differs from a, so it counts.</text>
          <text className="ov1682-cap" x={160} y={134}>The centre c has no partner, so it is skipped.</text>
        </g>
        <g className="ov1682-st ov1682-st3">
          <text className="ov1682-tx" x={160} y={62}>abba</text>
          <text className="ov1682-cap" x={160} y={116}>2 pairs x 2 letters = length 4. Centre c is dropped.</text>
          <text className="ov1682-cap" x={160} y={134}>Goal: longest even-length palindrome with the layer rule.</text>
        </g>
      </svg>
      <p className="ov1682-goal"><b>Goal:</b> find the longest palindromic subsequence of even length where adjacent layers never repeat a letter.</p>
    </div>
  )
}
