// Overview visual for Problem 3785: swap any two positions until no index holds a value its forbidden list names; count the fewest swaps.
const GOAL = 'Swap positions until no index holds a value forbidden there, using the fewest swaps'

const ARR = [2, 7, 2]
const FORBID = [2, 7, 4]

export default function OverviewVisual() {
  return (
    <div className="ov3785" role="img" aria-label={GOAL}>
      <style>{`
.ov3785{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3785 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3785 .cell{fill:var(--surface);stroke:var(--border)}
.ov3785 .bad{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3785-bad 8s steps(1,end) infinite}
@keyframes ov3785-bad{0%,40%{opacity:1}45%,100%{opacity:.4}}
.ov3785 .swap{stroke:var(--primary);stroke-width:2;fill:none;stroke-dasharray:60;stroke-dashoffset:60;animation:ov3785-swap 8s ease-in-out infinite}
@keyframes ov3785-swap{0%,45%{stroke-dashoffset:60}60%,100%{stroke-dashoffset:0}}
.ov3785 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3785 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3785 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3785 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3785 *{animation:none!important}.ov3785 .swap{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each index has a forbidden value; a value sitting on its forbidden spot must move</text>
        {ARR.map((v, i) => (
          <g key={i}>
            <rect className={v === FORBID[i] ? 'bad' : 'cell'} x={60 + i * 120} y="36" width="60" height="36" rx="6" />
            <text className="txt" x={90 + i * 120} y="54">{v}</text>
            <text className="lbl" x={90 + i * 120} y="88">forbidden {FORBID[i]}</text>
          </g>
        ))}
        <path className="swap" d="M90,34 Q210,0 330,34" />
        <text className="lbl" x="220" y="116">Swapping the two 2s would move a value off its forbidden spot</text>
        <text className="lbl" x="220" y="136">Count only the swaps needed to clear every conflict</text>
      </svg>
      <div className="cap">Conflicting positions are fixed with the fewest swaps; each swap clears conflicts at two indices.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
