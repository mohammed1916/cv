// Overview visual for Problem 3713: a substring is balanced when every distinct letter in it appears equally often; find the longest.
const GOAL = 'Find the longest substring where all letters that appear occur equally often'

const SUB = ['a', 'b', 'a', 'b', 'c']

export default function OverviewVisual() {
  return (
    <div className="ov3713" role="img" aria-label={GOAL}>
      <style>{`
.ov3713{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3713 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3713 .cell{fill:var(--surface);stroke:var(--border)}
.ov3713 .win{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3713-win 8s steps(1,end) infinite}
@keyframes ov3713-win{0%{transform:translateX(0)}50%{transform:translateX(0)}100%{transform:translateX(0)}}
.ov3713 .ok{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3713 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3713 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3713 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3713 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3713 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Window over a, b, a, b: each letter appears twice, so it is balanced</text>
        {SUB.map((c, i) => (
          <g key={i}>
            <rect className={i < 4 ? 'ok' : 'cell'} x={40 + i * 80} y="36" width="56" height="34" rx="6" />
            <text className="txt" x={68 + i * 80} y="53">{c}</text>
          </g>
        ))}
        <rect className="win" x="30" y="28" width="308" height="50" rx="8" />
        <text className="lbl" x="220" y="108">Adding c breaks the balance, so the window shrinks from the left</text>
        <text className="lbl" x="220" y="130">Keep the longest window seen that stays balanced</text>
      </svg>
      <div className="cap">Expand the window and shrink it when the letter counts stop matching.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
