// Overview visual for Problem 3686: count subsequences by the parity of their last value and by a run length of one or two.
const GOAL = 'Count stable subsequences by ending parity and current run length'

export default function OverviewVisual() {
  const seq = [2, 4, 3, 5]
  return (
    <div className="ov3686" role="img" aria-label={GOAL}>
      <style>{`
.ov3686{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3686 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3686 .cell{fill:var(--surface);stroke:var(--border)}
.ov3686 .run{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);opacity:0;animation:ov3686-run 8s steps(1,end) infinite}
.ov3686 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3686 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
@keyframes ov3686-run{0%,20%{opacity:1}25%,100%{opacity:0}}
.ov3686 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3686 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3686 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Scan left to right; each value extends the subsequences that end on the other parity</text>
        {seq.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={50 + i * 80} y="30" width="54" height="34" rx="6" />
            <text className="txt" x={77 + i * 80} y="47">{v}</text>
          </g>
        ))}
        <rect className="run" x="50" y="78" width="134" height="26" rx="5" />
        <text className="lbl" x="220" y="96">run of 2 same-parity values is allowed; a third in a row is not</text>
        <text className="lbl" x="220" y="132">Counts per parity and run length update at each step</text>
      </svg>
      <div className="cap">Each new value adds counts to the matching parity state, capped at run length two.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
