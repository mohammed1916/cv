// Overview visual for Problem 3694: removing a window of moves leaves prefix moves then suffix moves; prefix positions give every endpoint.
const GOAL = 'Count the distinct end points left after removing one window of moves'

const MOVES = ['R', 'U', 'L', 'D', 'R']

export default function OverviewVisual() {
  return (
    <div className="ov3694" role="img" aria-label={GOAL}>
      <style>{`
.ov3694{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3694 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3694 .cell{fill:var(--surface);stroke:var(--border)}
.ov3694 .cut{fill:none;stroke:var(--text-dim);stroke-dasharray:4 3}
.ov3694 .win{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3694-win 8s steps(1,end) infinite}
@keyframes ov3694-win{0%{transform:translateX(0)}33%{transform:translateX(40px)}66%{transform:translateX(80px)}100%{transform:translateX(0)}}
.ov3694 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3694 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3694 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3694 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3694 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Moves string; a sliding window is removed and the rest joins up</text>
        {MOVES.map((m, i) => (
          <g key={i}>
            <rect className="cell" x={40 + i * 76} y="32" width="60" height="34" rx="6" />
            <text className="txt" x={70 + i * 76} y="49">{m}</text>
          </g>
        ))}
        <rect className="win" x="110" y="26" width="76" height="46" rx="8" />
        <text className="lbl" x="220" y="100">Prefix end point + suffix moves gives one reachable end point</text>
        <text className="lbl" x="220" y="122">Prefix positions are computed once, so every window is checked fast</text>
        <text className="lbl" x="220" y="142">Count the distinct end points across all windows</text>
      </svg>
      <div className="cap">The window slides across the moves; each leftover prefix and suffix gives one end point.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
