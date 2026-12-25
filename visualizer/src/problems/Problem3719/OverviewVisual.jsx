// Overview visual for Problem 3719: a subarray is balanced when its distinct even values and distinct odd values are equally many; find the longest.
const GOAL = 'Find the longest subarray with equally many distinct even and distinct odd values'

const VALS = [2, 3, 4, 5, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3719" role="img" aria-label={GOAL}>
      <style>{`
.ov3719{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3719 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3719 .cell{fill:var(--surface);stroke:var(--border)}
.ov3719 .ev{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3719 .od{fill:var(--surface2);stroke:var(--primary);stroke-dasharray:3 2}
.ov3719 .win{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3719-win 8s steps(1,end) infinite}
@keyframes ov3719-win{0%{transform:translateX(0)}50%{transform:translateX(90px)}100%{transform:translateX(0)}}
.ov3719 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3719 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3719 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3719 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3719 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Solid cells are even, dashed are odd; the window needs equal distinct counts</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={v % 2 === 0 ? 'ev' : 'od'} x={40 + i * 74} y="34" width="58" height="34" rx="6" />
            <text className="txt" x={69 + i * 74} y="51">{v}</text>
          </g>
        ))}
        <rect className="win" x="32" y="26" width="236" height="50" rx="8" />
        <text className="lbl" x="220" y="108">Window 2..5 has distinct evens {'{2,4}'} and odds {'{3,5}'}: balanced</text>
        <text className="lbl" x="220" y="130">Track distinct counts as the window grows and shrinks</text>
      </svg>
      <div className="cap">Grow the window; shrink it when the even and odd distinct counts drift apart.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
