// Overview visual for Problem 3721: a subarray is balanced when its distinct even and distinct odd values are equally many; the longest one is wanted.
const GOAL = 'Find the longest subarray whose distinct even and odd value counts match'

const VALS = [1, 4, 6, 7, 9]

export default function OverviewVisual() {
  return (
    <div className="ov3721" role="img" aria-label={GOAL}>
      <style>{`
.ov3721{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3721 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3721 .cell{fill:var(--surface);stroke:var(--border)}
.ov3721 .ev{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3721 .od{fill:var(--surface2);stroke:var(--primary);stroke-dasharray:3 2}
.ov3721 .win{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3721-win 8s steps(1,end) infinite}
@keyframes ov3721-win{0%{transform:translateX(0)}50%{transform:translateX(160px)}100%{transform:translateX(0)}}
.ov3721 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3721 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3721 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3721 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3721 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Solid cells are even, dashed are odd; a window of distinct values is tested</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={v % 2 === 0 ? 'ev' : 'od'} x={40 + i * 80} y="34" width="58" height="34" rx="6" />
            <text className="txt" x={69 + i * 80} y="51">{v}</text>
          </g>
        ))}
        <rect className="win" x="32" y="26" width="194" height="50" rx="8" />
        <text className="lbl" x="220" y="108">Window 1..6 has distinct evens {'{4,6}'} and odds {'{1}'}: 2 vs 1, not balanced</text>
        <text className="lbl" x="220" y="130">Keep the longest window that stays equal</text>
      </svg>
      <div className="cap">Grow the window while the distinct counts stay equal; shrink it when they drift apart.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
