// Overview visual for Problem 1482: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1482-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1482-svg{width:100%;max-width:440px;height:auto;display:block}
.p1482-g{opacity:0;animation:p1482-st 8s infinite}
.p1482-d1{animation-delay:2s}.p1482-d2{animation-delay:4s}.p1482-d3{animation-delay:6s}
.p1482-tk{opacity:0;animation:p1482-mv 8s ease-in-out infinite}
.p1482-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1482-cap>div{grid-area:1/1;opacity:0;animation:p1482-st 8s infinite}
.p1482-cap>div:nth-child(2){animation-delay:2s}.p1482-cap>div:nth-child(3){animation-delay:4s}.p1482-cap>div:nth-child(4){animation-delay:6s}
.p1482-goal{color:var(--text);font-weight:600;text-align:center}
.p1482-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1482-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1482-b{fill:var(--surface2);stroke:var(--border)}
.p1482-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1482-e{stroke:var(--border);stroke-width:2}
.p1482-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1482-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1482-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1482-g,.p1482-cap>div,.p1482-tk,.p1482-cur,.p1482-a,.p1482-bb{animation:none!important}.p1482-cap>div{opacity:0}.p1482-cap>div:last-child{opacity:1}.p1482-g{opacity:0}.p1482-g.p1482-d3{opacity:1}.p1482-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const bloom = [3, 1, 5, 2, 4, 6]
  const cx = i => 45 + i * 54
  return (
    <>
      <style>{CSS}</style>
      <div className="p1482-wrap">
        <svg className="p1482-svg" viewBox="0 0 360 200" role="img" aria-label="Flowers bloom on their days and runs of adjacent bloomed flowers make bouquets">
          {bloom.map((d, i) => (
            <g key={i}>
              <rect x={cx(i) - 23} y="70" width="46" height="40" rx="6" className="p1482-b" />
              <text x={cx(i)} y="90" className="p1482-t">{d}</text>
              <text x={cx(i)} y="124" className="p1482-l">flower {i + 1}</text>
            </g>
          ))}
          <g className="p1482-g">
            <text x="180" y="30" className="p1482-t">range of days 1 to 6: test the middle day 4</text>
          </g>
          <g className="p1482-g p1482-d1">
            <text x="180" y="30" className="p1482-t">bloomed by day 4 are highlighted</text>
            {[0, 1, 3, 4].map(i => (
              <rect key={i} x={cx(i) - 23} y="70" width="46" height="40" rx="6" className="p1482-h" />
            ))}
          </g>
          <g className="p1482-g p1482-d2">
            <text x="180" y="30" className="p1482-t">runs of 2 adjacent bloomed flowers</text>
            <rect x={cx(0) - 26} y="62" width="104" height="56" rx="8" className="p1482-mst" fill="none" />
            <rect x={cx(3) - 26} y="62" width="104" height="56" rx="8" className="p1482-mst" fill="none" />
            <text x={cx(0) + 26} y="150" className="p1482-l">bouquet 1</text>
            <text x={cx(3) + 26} y="150" className="p1482-l">bouquet 2</text>
          </g>
          <g className="p1482-g p1482-d3">
            <text x="180" y="30" className="p1482-t">2 bouquets fit: day 4 works, search earlier</text>
            <text x="180" y="176" className="p1482-l">next: test a day between 1 and 4</text>
          </g>
        </svg>
        <div className="p1482-cap">
          <div>Binary search over days: the answer is between day 1 and day 6</div>
          <div>Test day 4: flowers that have bloomed by then are highlighted</div>
          <div>Scan the garden: each run of k adjacent flowers makes one bouquet</div>
          <div>Enough bouquets, so the answer is day 4 or earlier</div>
        </div>
        <div className="p1482-goal">Goal: the earliest day on which m bouquets of k adjacent flowers can be made</div>
      </div>
    </>
  )
}
