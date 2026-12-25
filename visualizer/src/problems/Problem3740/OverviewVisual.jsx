// Overview visual for Problem 3740: pick three equal values at increasing indices and minimise the sum of their index distances; -1 when none exist.
const GOAL = 'Pick three equal values at increasing indices with the smallest index distance sum'

const VALS = [7, 3, 7, 3, 7, 3]

export default function OverviewVisual() {
  return (
    <div className="ov3740" role="img" aria-label={GOAL}>
      <style>{`
.ov3740{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3740 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3740 .cell{fill:var(--surface);stroke:var(--border)}
.ov3740 .pick{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3740-pick 7s steps(1,end) infinite}
@keyframes ov3740-pick{0%,40%{opacity:.3}45%,100%{opacity:1}}
.ov3740 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3740 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3740 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3740 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3740 *{animation:none!important}.ov3740 .pick{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Three 7s at indices 0, 2, 4: pairwise distances 2 + 2 + 4 = 8</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={v === 7 && i % 2 === 0 ? 'pick' : 'cell'} x={30 + i * 66} y="34" width="54" height="34" rx="6" />
            <text className="txt" x={57 + i * 66} y="51">{v}</text>
            <text className="lbl" x={57 + i * 66} y="84">{i}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="108">Equal values only; if fewer than three match, the answer is -1</text>
        <text className="lbl" x="220" y="130">Tighter index spacing gives a smaller sum</text>
      </svg>
      <div className="cap">Group equal values by position; the closest three consecutive matches minimise the sum.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
