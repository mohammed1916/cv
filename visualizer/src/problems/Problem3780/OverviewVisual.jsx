// Overview visual for Problem 3780: group numbers by remainder mod 3; only the top three of one group or one from each group can form the best triple.
const GOAL = 'Group numbers by remainder mod 3; the best triple is the top three of one group or one from each'

const GROUPS = [
  { r: 0, vals: [9, 6] },
  { r: 1, vals: [7, 4, 1] },
  { r: 2, vals: [5, 2] },
]

export default function OverviewVisual() {
  return (
    <div className="ov3780" role="img" aria-label={GOAL}>
      <style>{`
.ov3780{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3780 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3780 .cell{fill:var(--surface);stroke:var(--border)}
.ov3780 .pick{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3780-pick 8s steps(1,end) infinite}
@keyframes ov3780-pick{0%,40%{opacity:.4}45%,100%{opacity:1}}
.ov3780 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3780 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3780 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3780 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3780 *{animation:none!important}.ov3780 .pick{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Rows are remainder classes mod 3; the chosen triple sits in one row or spans all three</text>
        {GROUPS.map((g, row) => (
          <g key={g.r}>
            <text className="lbl" x="22" y={52 + row * 40}>r={g.r}</text>
            {g.vals.map((v, i) => (
              <g key={v}>
                <rect className={row === 1 && i < 3 ? 'pick' : 'cell'} x={50 + i * 60} y={34 + row * 40} width="50" height="30" rx="5" />
                <text className="txt" x={75 + i * 60} y={49 + row * 40}>{v}</text>
              </g>
            ))}
          </g>
        ))}
        <text className="lbl" x="220" y="150">Shaded: the top three of remainder 1 form the best triple here</text>
      </svg>
      <div className="cap">Compare the best triple from one class against one value taken from each class.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
