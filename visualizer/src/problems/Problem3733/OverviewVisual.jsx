// Overview visual for Problem 3733: a time limit is feasible when each drone has enough free hours and together they have enough free hours in total.
const GOAL = 'Check that each drone has enough free hours and the total covers the need'

const DRONES = [4, 1, 5]

export default function OverviewVisual() {
  return (
    <div className="ov3733" role="img" aria-label={GOAL}>
      <style>{`
.ov3733{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3733 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3733 .track{fill:var(--surface);stroke:var(--border)}
.ov3733 .fill{fill:var(--primary);transform-box:fill-box;transform-origin:left;animation:ov3733-fill 7s ease-in-out infinite}
@keyframes ov3733-fill{0%{transform:scaleX(0)}40%,100%{transform:scaleX(1)}}
.ov3733 .lbl{font:12px sans-serif;fill:var(--text-dim)}
.ov3733 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3733 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3733 *{animation:none!important}.ov3733 .fill{transform:none}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="10" y="14">Free hours per drone against the need of 6 each</text>
        {DRONES.map((h, i) => (
          <g key={i}>
            <text className="lbl" x="10" y={42 + i * 32}>drone {i + 1}</text>
            <rect className="track" x="90" y={30 + i * 32} width="320" height="18" rx="5" />
            <rect className="fill" x="90" y={30 + i * 32} width={h * 40} height="18" rx="5" />
          </g>
        ))}
        <text className="lbl" x="10" y="140">Drone 2 has too few free hours alone, but the pool of 10 covers the total</text>
      </svg>
      <div className="cap">Each drone must meet its share, and the combined free hours must cover the whole need.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
