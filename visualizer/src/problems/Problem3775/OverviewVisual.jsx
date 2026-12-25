// Overview visual for Problem 3775: keep the first word, then reverse each later word whose vowel count matches the first word's.
const GOAL = 'Keep the first word and reverse each later word whose vowel count matches it'

const WORDS = [['hello', 2], ['sky', 0], ['tea', 2]]

export default function OverviewVisual() {
  return (
    <div className="ov3775" role="img" aria-label={GOAL}>
      <style>{`
.ov3775{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3775 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3775 .cell{fill:var(--surface);stroke:var(--border)}
.ov3775 .flip{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3775-flip 7s steps(1,end) infinite}
@keyframes ov3775-flip{0%,40%{opacity:.4}45%,100%{opacity:1}}
.ov3775 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3775 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3775 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3775 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3775 *{animation:none!important}.ov3775 .flip{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">First word has 2 vowels; later words with 2 vowels get reversed</text>
        {WORDS.map(([w, v], i) => {
          const match = v === 2 && i > 0
          const shown = match ? w.split('').reverse().join('') : w
          return (
            <g key={i}>
              <rect className={match ? 'flip' : 'cell'} x={40 + i * 130} y="40" width="110" height="36" rx="6" />
              <text className="txt" x={95 + i * 130} y="58">{shown}</text>
              <text className="lbl" x={95 + i * 130} y="92">{v} vowels</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="122">hello stays; tea (2 vowels) is reversed to aet; sky stays</text>
        <text className="lbl" x="220" y="142">Output joins the words in their original order</text>
      </svg>
      <div className="cap">Vowel counts decide which later words are reversed; the first word is always kept.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
