const css = `
.ov1734-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1734-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1734-st { opacity: 0; animation: ov1734-fade 12s linear infinite; }
.ov1734-st1 { animation-delay: 3s; }
.ov1734-st2 { animation-delay: 6s; }
.ov1734-st3 { animation-delay: 9s; }
@keyframes ov1734-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1734-e { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1734-odd { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.4; }
.ov1734-p { fill: var(--primary); fill-opacity: .6; stroke: var(--primary); stroke-width: 1.6; }
.ov1734-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1734-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1734-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1734-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1734-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1734-st { animation: none; opacity: 0; }
  .ov1734-st3 { opacity: 1; }
}
`

// encoded = [6, 5, 4, 6], so n = 5. Hidden permutation: [2, 4, 1, 5, 3].
// XOR of 1..5 is 1. The odd-indexed encoded values (5 and 6) XOR to 3, so perm[0] = 1 XOR 3 = 2.
const enc = [6, 5, 4, 6]
const EX = i => 40 + i * 66
const Enc = ({ cls = () => 'ov1734-e' }) => enc.map((v, i) => (
  <g key={i}>
    <rect className={cls(i)} x={EX(i) - 24} y={30} width={48} height={34} rx={7} />
    <text className="ov1734-tx" x={EX(i)} y={47}>{v}</text>
    <text className="ov1734-lb" x={EX(i)} y={78}>{`e${i}`}</text>
  </g>
))
const Perm = ({ upto = 0 }) => [2, 4, 1, 5, 3].slice(0, upto).map((v, i) => (
  <g key={i}>
    <rect className="ov1734-p" x={40 + i * 50} y={100} width={40} height={30} rx={6} />
    <text className="ov1734-tx" x={60 + i * 50} y={115}>{v}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1734-root" role="img" aria-label="Recover the hidden permutation: XOR of 1..n gives the XOR of the odd-indexed values, and each next value is the previous XOR the encoded value.">
      <style>{css}</style>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <g className="ov1734-st ov1734-st0">
          <Enc />
          <text className="ov1734-cap" x={160} y={116}>Encoded array of length 4, so n = 5.</text>
          <text className="ov1734-cap" x={160} y={134}>encoded[i] = perm[i] XOR perm[i+1].</text>
        </g>
        <g className="ov1734-st ov1734-st1">
          <Enc cls={i => (i % 2 === 1 ? 'ov1734-odd' : 'ov1734-e')} />
          <text className="ov1734-cap" x={160} y={116}>XOR of 1..5 is 1. XOR of e1 and e3 (5 and 6) is 3.</text>
          <text className="ov1734-cap" x={160} y={134}>So perm[0] = 1 XOR 3 = 2.</text>
        </g>
        <g className="ov1734-st ov1734-st2">
          <Enc />
          <Perm upto={1} />
          <text className="ov1734-cap" x={160} y={146}>Each next value: previous XOR encoded. 2, 2^6=4, ...</text>
        </g>
        <g className="ov1734-st ov1734-st3">
          <Enc />
          <Perm upto={5} />
          <text className="ov1734-cap" x={160} y={146}>Goal: perm = [2, 4, 1, 5, 3].</text>
        </g>
      </svg>
      <p className="ov1734-goal"><b>Goal:</b> rebuild the hidden permutation from the XOR of each adjacent pair.</p>
    </div>
  )
}
