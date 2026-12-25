// Overview visual for Problem 3680: fill a day-by-match grid so every ordered pair plays once and no team repeats on consecutive days.
const GOAL = 'Every ordered home and away pair appears once, and no team plays on two consecutive days'

export default function OverviewVisual() {
  const days = [0, 1, 2, 3]
  const pairs = [['1','2'],['2','3'],['3','1'],['1','3']]
  return (
    <div className="ov3680" role="img" aria-label={GOAL}>
      <style>{`
.ov3680{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3680 svg{width:100%;max-width:460px;height:auto;justify-self:center}
.ov3680 .cell{fill:var(--surface);stroke:var(--border)}
.ov3680 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3680 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3680 .play{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);opacity:0;animation:ov3680-play 8s steps(1,end) infinite}
.ov3680 .d0{animation-delay:0s}.ov3680 .d1{animation-delay:2s}.ov3680 .d2{animation-delay:4s}.ov3680 .d3{animation-delay:6s}
@keyframes ov3680-play{0%{opacity:0}5%,22%{opacity:1}27%,100%{opacity:0}}
.ov3680 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3680 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3680 *{animation:none!important}.ov3680 .play{opacity:1}}
`}</style>
      <svg viewBox="0 0 460 150" aria-hidden="true">
        <text className="lbl" x="230" y="12">Days across, match slots down; each day one pairing is placed</text>
        {days.map(d => <text key={d} className="lbl" x={110 + d * 80} y="30">Day {d + 1}</text>)}
        {pairs.map((p, d) => (
          <g key={d} className={`play d${d}`}>
            <rect x={80 + d * 80} y="40" width="60" height="30" rx="6" />
            <text className="txt" x={110 + d * 80} y="55">{p[0]} v {p[1]}</text>
          </g>
        ))}
        <rect className="cell" x="20" y="90" width="420" height="30" rx="6" />
        <text className="txt" x="230" y="105">Team 1 may not play again on the very next day</text>
        <text className="lbl" x="230" y="142">No schedule exists when a required pairing cannot fit: return an empty array</text>
      </svg>
      <div className="cap">Each day one match is placed, checked against all ordered pairs and the consecutive-day rule.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
