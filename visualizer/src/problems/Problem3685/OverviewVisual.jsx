// Overview visual for Problem 3685: for a cap x, every element is clipped to x, then a subset-sum table reports which totals are reachable.
const GOAL = 'For each cap, check whether a subsequence of capped values can reach k'

export default function OverviewVisual() {
  const vals = [5, 1, 4]
  return (
    <div className="ov3685" role="img" aria-label={GOAL}>
      <style>{`
.ov3685{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3685 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3685 .cell{fill:var(--surface);stroke:var(--border)}
.ov3685 .clip{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3685-clip 8s steps(1,end) infinite}
.ov3685 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3685 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3685 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3685 .goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ov3685-clip{0%{transform:scaleY(1)}33%{transform:scaleY(.6)}66%{transform:scaleY(.3)}100%{transform:scaleY(1)}}
@media (prefers-reduced-motion: reduce){.ov3685 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Original values, then each cap x clips the tall bars down to x</text>
        {vals.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={60 + i * 90} y={100 - v * 12} width="50" height={v * 12} rx="4" />
            <text className="txt" x={85 + i * 90} y="116">{v}</text>
            <rect className="clip" x={60 + i * 90} y={100 - Math.min(v, 3) * 12} width="50" height={Math.min(v, 3) * 12} rx="4" style={{ transformOrigin: 'bottom' }} />
          </g>
        ))}
        <text className="lbl" x="220" y="140">Cap 3: values 5, 1, 4 become 3, 1, 3; reachable totals come from the table</text>
      </svg>
      <div className="cap">Clip the values, run a subset-sum table, then move to the next cap.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
