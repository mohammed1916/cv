// Overview visual for Problem 3692: group letters by how often they occur, then keep the frequency group with the most distinct letters.
const GOAL = 'Keep the frequency group that holds the most distinct letters'

const GROUPS = [
  { freq: 1, letters: ['c', 'd'] },
  { freq: 2, letters: ['a', 'b', 'e'] },
  { freq: 3, letters: ['f'] },
]

export default function OverviewVisual() {
  return (
    <div className="ov3692" role="img" aria-label={GOAL}>
      <style>{`
.ov3692{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3692 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3692 .cell{fill:var(--surface);stroke:var(--border)}
.ov3692 .win{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3692-win 7s steps(1,end) infinite;opacity:.25}
.ov3692 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3692 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
@keyframes ov3692-win{0%,60%{opacity:.25}65%,100%{opacity:1}}
.ov3692 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3692 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3692 *{animation:none!important}.ov3692 .win{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Letters bucketed by how often each occurs</text>
        {GROUPS.map((g, r) => (
          <g key={g.freq}>
            <text className="lbl" x="40" y={50 + r * 36}>freq {g.freq}</text>
            {g.letters.map((ch, i) => (
              <g key={ch}>
                <rect className={g.letters.length === 3 ? 'win' : 'cell'} x={100 + i * 56} y={32 + r * 36} width="46" height="28" rx="5" />
                <text className="txt" x={123 + i * 56} y={46 + r * 36}>{ch}</text>
              </g>
            ))}
          </g>
        ))}
        <text className="lbl" x="220" y="148">Group with the most distinct letters wins</text>
      </svg>
      <div className="cap">Count each letter, bucket by count, then compare how many distinct letters each bucket holds.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
