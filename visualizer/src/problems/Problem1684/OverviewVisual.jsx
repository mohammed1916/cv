const css = `
.ov1684-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1684-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1684-st { opacity: 0; animation: ov1684-fade 12s linear infinite; }
.ov1684-st1 { animation-delay: 3s; }
.ov1684-st2 { animation-delay: 6s; }
.ov1684-st3 { animation-delay: 9s; }
@keyframes ov1684-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1684-ok { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.4; }
.ov1684-no { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; stroke-width: 1.4; }
.ov1684-box { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1684-tile { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1684-tx { fill: var(--text); font: 700 14px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1684-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1684-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1684-count { fill: var(--text); font: 700 22px system-ui, sans-serif; text-anchor: middle; }
.ov1684-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1684-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1684-st { animation: none; opacity: 0; }
  .ov1684-st3 { opacity: 1; }
}
`

// allowed = "abc"; words = ["ab", "cd", "bac"]. A word counts only if every letter is allowed.
const allowed = ['a', 'b', 'c']
const Allowed = () => allowed.map((c, i) => (
  <g key={c}>
    <rect className="ov1684-box" x={112 + i * 46} y={18} width={38} height={30} rx={6} />
    <text className="ov1684-tx" x={131 + i * 46} y={33}>{c}</text>
  </g>
))
const Word = ({ word, y, cls }) => (
  <g>
    <text className="ov1684-lb" x={40} y={y + 15}>{word.id}</text>
    {word.letters.map((ch, i) => {
      const allowedHere = allowed.includes(ch)
      return (
        <g key={i}>
          <rect className={cls === 'bad' && !allowedHere && i === word.letters.indexOf(ch) ? 'ov1684-no' : allowedHere ? 'ov1684-ok' : 'ov1684-tile'} x={70 + i * 44} y={y} width={36} height={30} rx={6} />
          <text className="ov1684-tx" x={88 + i * 44} y={y + 15}>{ch}</text>
        </g>
      )
    })}
  </g>
)
const W = [
  { id: 'w1', letters: ['a', 'b'] },
  { id: 'w2', letters: ['c', 'd'] },
  { id: 'w3', letters: ['b', 'a', 'c'] },
]

export default function OverviewVisual() {
  return (
    <div className="ov1684-root" role="img" aria-label="Check each word's letters against the allowed set and count the words that use only allowed letters.">
      <style>{css}</style>
      <svg viewBox="0 0 320 200" aria-hidden="true">
        <text className="ov1684-lb" x={60} y={36}>allowed</text>
        <Allowed />
        <g className="ov1684-st ov1684-st0">
          <Word word={W[0]} y={64} />
          <Word word={W[1]} y={104} />
          <Word word={W[2]} y={144} />
          <text className="ov1684-count" x={270} y={92}>0</text>
          <text className="ov1684-cap" x={160} y={190}>Count starts at 0. Test every letter of every word.</text>
        </g>
        <g className="ov1684-st ov1684-st1">
          <Word word={W[0]} y={64} />
          <text className="ov1684-count" x={270} y={92}>1</text>
          <text className="ov1684-cap" x={160} y={190}>w1: a and b are both allowed, so the count goes to 1.</text>
        </g>
        <g className="ov1684-st ov1684-st2">
          <Word word={W[1]} y={104} cls="bad" />
          <text className="ov1684-count" x={270} y={92}>1</text>
          <text className="ov1684-cap" x={160} y={190}>w2: c is allowed but d is not, so the word is rejected.</text>
        </g>
        <g className="ov1684-st ov1684-st3">
          <Word word={W[2]} y={144} />
          <text className="ov1684-count" x={270} y={92}>2</text>
          <text className="ov1684-cap" x={160} y={190}>w3 uses only a, b, c, so the answer is 2. Goal reached.</text>
        </g>
      </svg>
      <p className="ov1684-goal"><b>Goal:</b> count the words whose every letter appears in the allowed set.</p>
    </div>
  )
}
