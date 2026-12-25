// Overview visual for Problem 3735: reverse one prefix or one suffix of the string, then keep the smallest result.
const GOAL = 'Reverse one prefix or one suffix and keep the smallest resulting string'

const WORD = ['b', 'a', 'c']

export default function OverviewVisual() {
  return (
    <div className="ov3735" role="img" aria-label={GOAL}>
      <style>{`
.ov3735{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3735 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3735 .cell{fill:var(--surface);stroke:var(--border)}
.ov3735 .rev{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3735 .flip{animation:ov3735-flip 7s steps(1,end) infinite}
@keyframes ov3735-flip{0%,30%{transform:translateX(0)}35%,100%{transform:translateX(0)}}
.ov3735 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3735 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3735 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3735 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3735 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Reverse the first two letters (prefix) or the last two (suffix)</text>
        {WORD.map((c, i) => (
          <g key={i} className="flip">
            <rect className={i < 2 ? 'rev' : 'cell'} x={100 + i * 70} y="40" width="56" height="36" rx="6" />
            <text className="txt" x={128 + i * 70} y="58">{c}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">Prefix reversal of b a gives a b c; the smallest candidate wins</text>
        <text className="lbl" x="220" y="128">Compare every candidate from both ends and keep the minimum</text>
      </svg>
      <div className="cap">Try each end reversal, then keep whichever string sorts first.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
