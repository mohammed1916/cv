// Overview visual for Problem 3789: units sell singly or in combined bundles at fixed prices; the cheapest split only needs a few counts tested.
const GOAL = 'Buy single and combined units at fixed prices; test only a few bundle counts for the cheapest split'

const OFFERS = [['single', 4], ['pair', 7], ['triple', 9]]

export default function OverviewVisual() {
  return (
    <div className="ov3789" role="img" aria-label={GOAL}>
      <style>{`
.ov3789{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3789 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3789 .cell{fill:var(--surface);stroke:var(--border)}
.ov3789 .best{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3789-best 8s steps(1,end) infinite}
@keyframes ov3789-best{0%,40%{opacity:.4}45%,100%{opacity:1}}
.ov3789 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3789 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3789 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3789 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3789 *{animation:none!important}.ov3789 .best{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Offers: one unit, a bundle of two, a bundle of three; the cheapest cover wins</text>
        {OFFERS.map(([name, price], i) => (
          <g key={name}>
            <rect className={name === 'pair' ? 'best' : 'cell'} x={40 + i * 130} y="36" width="110" height="40" rx="6" />
            <text className="txt" x={95 + i * 130} y="52">{name}</text>
            <text className="lbl" x={95 + i * 130} y="68">cost {price}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="106">Need 4 units: two pairs cost 14, one pair plus two singles cost 15</text>
        <text className="lbl" x="220" y="130">Only a few bundle counts need checking, not every mix</text>
      </svg>
      <div className="cap">Compare the cost of covering the need with each bundle count; test only the few that matter.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
