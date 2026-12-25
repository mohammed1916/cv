// Overview visual for Problem 3800: fix mismatched bits with single flips, swaps inside a string, or cross swaps; take the cheapest mix.
const GOAL = 'Fix mismatched bits with the cheapest mix of flips, in-string swaps and cross swaps'

const A = ['1', '0', '1', '0']
const B = ['0', '0', '1', '1']

export default function OverviewVisual() {
  return (
    <div className="ov3800" role="img" aria-label={GOAL}>
      <style>{`
.ov3800{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3800 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3800 .cell{fill:var(--surface);stroke:var(--border)}
.ov3800 .bad{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3800-bad 8s steps(1,end) infinite}
@keyframes ov3800-bad{0%,40%{opacity:1}45%,100%{opacity:.5}}
.ov3800 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3800 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3800 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3800 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3800 *{animation:none!important}.ov3800 .bad{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Source string (top) against target (bottom); highlighted cells mismatch</text>
        {A.map((c, i) => {
          const bad = c !== B[i]
          return (
            <g key={'a' + i}>
              <rect className={bad ? 'bad' : 'cell'} x={60 + i * 90} y="30" width="54" height="30" rx="5" />
              <text className="txt" x={87 + i * 90} y="45">{c}</text>
              <rect className={bad ? 'bad' : 'cell'} x={60 + i * 90} y="72" width="54" height="30" rx="5" />
              <text className="txt" x={87 + i * 90} y="87">{B[i]}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="122">Mismatches at positions 0 and 3 need a fix; a cross swap can clear two at once</text>
        <text className="lbl" x="220" y="142">Choose the cheapest combination of the three operations</text>
      </svg>
      <div className="cap">Each mismatched position is fixed by the cheapest operation that covers it.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
