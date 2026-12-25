// Overview visual for Problem 3761: scan left to right and remember the latest index of each value; a reversed partner seen earlier gives a match.
const GOAL = 'Pair each value with the latest earlier index holding its reversed value'

const VALS = [12, 21, 33, 12]

export default function OverviewVisual() {
  return (
    <div className="ov3761" role="img" aria-label={GOAL}>
      <style>{`
.ov3761{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3761 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3761 .cell{fill:var(--surface);stroke:var(--border)}
.ov3761 .hit{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3761 .arc{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:100;stroke-dashoffset:100;animation:ov3761-arc 8s ease-in-out infinite}
@keyframes ov3761-arc{0%,15%{stroke-dashoffset:100}45%,100%{stroke-dashoffset:0}}
.ov3761 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3761 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3761 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3761 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3761 *{animation:none!important}.ov3761 .arc{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Reversed partners: 12 pairs with 21, a later match closes the pair</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={v === 21 || i === 3 ? 'hit' : 'cell'} x={40 + i * 96} y="56" width="70" height="36" rx="6" />
            <text className="txt" x={75 + i * 96} y="74">{v}</text>
            <text className="lbl" x={75 + i * 96} y="106">{i}</text>
          </g>
        ))}
        <path className="arc" d="M75,52 Q171,10 171,52" />
        <text className="lbl" x="220" y="132">Index 1 (21) matches the latest 12 at index 0</text>
      </svg>
      <div className="cap">A map of latest indices turns each mirror check into a single lookup.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
