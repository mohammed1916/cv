// Overview visual for Problem 3746: a running a-minus-b balance; balanced removals cancel, and the letters left over are the final imbalance.
const GOAL = 'Track a running a-minus-b balance; what remains after cancelling pairs is the imbalance'

const SEQ = ['a', 'b', 'a', 'a']

export default function OverviewVisual() {
  return (
    <div className="ov3746" role="img" aria-label={GOAL}>
      <style>{`
.ov3746{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3746 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3746 .cell{fill:var(--surface);stroke:var(--border)}
.ov3746 .a{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3746 .cancel{animation:ov3746-cancel 7s steps(1,end) infinite}
@keyframes ov3746-cancel{0%,40%{opacity:1}45%,100%{opacity:.25}}
.ov3746 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3746 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3746 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3746 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3746 *{animation:none!important}.ov3746 .cancel{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each a and b cancels one of the other letter when balanced</text>
        {SEQ.map((c, i) => (
          <g key={i} className={i === 1 ? 'cancel' : undefined}>
            <rect className={c === 'a' ? 'a' : 'cell'} x={60 + i * 90} y="36" width="56" height="36" rx="6" />
            <text className="txt" x={88 + i * 90} y="54">{c}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">a then b cancel; two a's remain unpaired</text>
        <text className="lbl" x="220" y="128">Leftover a count is the answer's imbalance</text>
      </svg>
      <div className="cap">Pairs of opposite letters cancel as the scan moves; the unpaired letters are what count.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
