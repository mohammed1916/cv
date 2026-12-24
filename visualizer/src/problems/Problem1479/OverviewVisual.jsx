// Overview visual for Problem 1479: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1479-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1479-svg{width:100%;max-width:440px;height:auto;display:block}
.p1479-g{opacity:0;animation:p1479-st 8s infinite}
.p1479-d1{animation-delay:2s}.p1479-d2{animation-delay:4s}.p1479-d3{animation-delay:6s}
.p1479-tk{opacity:0;animation:p1479-mv 8s ease-in-out infinite}
.p1479-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1479-cap>div{grid-area:1/1;opacity:0;animation:p1479-st 8s infinite}
.p1479-cap>div:nth-child(2){animation-delay:2s}.p1479-cap>div:nth-child(3){animation-delay:4s}.p1479-cap>div:nth-child(4){animation-delay:6s}
.p1479-goal{color:var(--text);font-weight:600;text-align:center}
.p1479-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1479-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1479-b{fill:var(--surface2);stroke:var(--border)}
.p1479-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1479-e{stroke:var(--border);stroke-width:2}
.p1479-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1479-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1479-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1479-g,.p1479-cap>div,.p1479-tk,.p1479-cur,.p1479-a,.p1479-bb{animation:none!important}.p1479-cap>div{opacity:0}.p1479-cap>div:last-child{opacity:1}.p1479-g{opacity:0}.p1479-g.p1479-d3{opacity:1}.p1479-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const raw = [['1', 'Books', 'D1', '3'], ['2', 'Pens', 'D2', '2'], ['3', 'Books', 'D3', '4']]
  const days = ['Mon', 'Tue', 'Wed']
  return (
    <>
      <style>{CSS}</style>
      <div className="p1479-wrap">
        <svg className="p1479-svg" viewBox="0 0 360 200" role="img" aria-label="Orders are tagged with a weekday and then pivoted into one column per day">
          <g className="p1479-g">
            <text x="180" y="24" className="p1479-t">orders: id, category, date, qty</text>
            {raw.map((r, i) => (
              <text key={i} x="180" y={58 + 26 * i} className="p1479-t">{r.join('  ·  ')}</text>
            ))}
          </g>
          <g className="p1479-g p1479-d1">
            <text x="180" y="24" className="p1479-t">tag each order with its weekday</text>
            {raw.map((r, i) => (
              <text key={i} x="180" y={58 + 26 * i} className="p1479-t">{r.join('  ·  ')}  →  {days[i]}</text>
            ))}
          </g>
          <g className="p1479-g p1479-d2">
            <text x="20" y="24" className="p1479-t">category      Mon      Tue      Wed</text>
            <text x="20" y="62" className="p1479-t">Books      3      0      4</text>
            <text x="20" y="90" className="p1479-t">Pens      0      2      0</text>
          </g>
          <g className="p1479-g p1479-d3">
            <rect x="200" y="50" width="34" height="20" rx="4" className="p1479-mst" fill="none" />
            <rect x="130" y="78" width="34" height="20" rx="4" className="p1479-mst" fill="none" />
            <rect x="262" y="78" width="34" height="20" rx="4" className="p1479-mst" fill="none" />
            <text x="180" y="150" className="p1479-t">zero totals stay in the table</text>
            <text x="180" y="176" className="p1479-l">every category gets a column for each day</text>
          </g>
        </svg>
        <div className="p1479-cap">
          <div>Start with raw order rows: id, category, date and quantity</div>
          <div>Attach a weekday name to each order</div>
          <div>Pivot: sum quantities into one column per day, per category</div>
          <div>Days with no orders show 0, so every column is present</div>
        </div>
        <div className="p1479-goal">Goal: one row per category with one quantity column for each day</div>
      </div>
    </>
  )
}
