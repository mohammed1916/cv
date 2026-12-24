// Overview visual for Problem 1484: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1484-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1484-svg{width:100%;max-width:440px;height:auto;display:block}
.p1484-g{opacity:0;animation:p1484-st 8s infinite}
.p1484-d1{animation-delay:2s}.p1484-d2{animation-delay:4s}.p1484-d3{animation-delay:6s}
.p1484-tk{opacity:0;animation:p1484-mv 8s ease-in-out infinite}
.p1484-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1484-cap>div{grid-area:1/1;opacity:0;animation:p1484-st 8s infinite}
.p1484-cap>div:nth-child(2){animation-delay:2s}.p1484-cap>div:nth-child(3){animation-delay:4s}.p1484-cap>div:nth-child(4){animation-delay:6s}
.p1484-goal{color:var(--text);font-weight:600;text-align:center}
.p1484-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1484-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1484-b{fill:var(--surface2);stroke:var(--border)}
.p1484-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1484-e{stroke:var(--border);stroke-width:2}
.p1484-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1484-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1484-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1484-g,.p1484-cap>div,.p1484-tk,.p1484-cur,.p1484-a,.p1484-bb{animation:none!important}.p1484-cap>div{opacity:0}.p1484-cap>div:last-child{opacity:1}.p1484-g{opacity:0}.p1484-g.p1484-d3{opacity:1}.p1484-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const rows = ['D1  Cup', 'D1  Pan', 'D1  Cup', 'D2  Mat']
  return (
    <>
      <style>{CSS}</style>
      <div className="p1484-wrap">
        <svg className="p1484-svg" viewBox="0 0 360 200" role="img" aria-label="Duplicate same-day rows are removed, then products are grouped per date">
          <g className="p1484-g">
            <text x="180" y="24" className="p1484-t">raw rows: date and product</text>
            {rows.map((r, i) => <text key={i} x="180" y={56 + 24 * i} className="p1484-t">{r}</text>)}
          </g>
          <g className="p1484-g p1484-d1">
            <text x="180" y="24" className="p1484-t">DISTINCT: the repeated D1 Cup is dropped</text>
            <rect x="110" y="66" width="140" height="22" rx="5" className="p1484-h" />
            <text x="180" y="56" className="p1484-t">D1 Pan</text>
            <text x="180" y="80" className="p1484-t">D1 Cup</text>
            <text x="180" y="104" className="p1484-t">D2 Mat</text>
          </g>
          <g className="p1484-g p1484-d2">
            <text x="180" y="24" className="p1484-t">group by date: count and sorted list</text>
            <text x="180" y="66" className="p1484-t">D1: num_sold 2, Cup,Pan</text>
            <text x="180" y="94" className="p1484-t">D2: num_sold 1, Mat</text>
          </g>
          <g className="p1484-g p1484-d3">
            <text x="180" y="24" className="p1484-t">ORDER BY date: final table</text>
            <text x="180" y="66" className="p1484-h p1484-t">D1  2  Cup,Pan</text>
            <text x="180" y="94" className="p1484-h p1484-t">D2  1  Mat</text>
          </g>
        </svg>
        <div className="p1484-cap">
          <div>Raw rows can repeat the same product on the same day</div>
          <div>Keep one row per (date, product) pair</div>
          <div>Count the distinct products per date and join them in sorted order</div>
          <div>Return one row per date, ordered by date</div>
        </div>
        <div className="p1484-goal">Goal: one row per date with its distinct product count and sorted product list</div>
      </div>
    </>
  )
}
