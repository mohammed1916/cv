// Overview visual for Problem 1488: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1488-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1488-svg{width:100%;max-width:440px;height:auto;display:block}
.p1488-g{opacity:0;animation:p1488-st 8s infinite}
.p1488-d1{animation-delay:2s}.p1488-d2{animation-delay:4s}.p1488-d3{animation-delay:6s}
.p1488-tk{opacity:0;animation:p1488-mv 8s ease-in-out infinite}
.p1488-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1488-cap>div{grid-area:1/1;opacity:0;animation:p1488-st 8s infinite}
.p1488-cap>div:nth-child(2){animation-delay:2s}.p1488-cap>div:nth-child(3){animation-delay:4s}.p1488-cap>div:nth-child(4){animation-delay:6s}
.p1488-goal{color:var(--text);font-weight:600;text-align:center}
.p1488-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1488-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1488-b{fill:var(--surface2);stroke:var(--border)}
.p1488-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1488-e{stroke:var(--border);stroke-width:2}
.p1488-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1488-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1488-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1488-g,.p1488-cap>div,.p1488-tk,.p1488-cur,.p1488-a,.p1488-bb{animation:none!important}.p1488-cap>div{opacity:0}.p1488-cap>div:last-child{opacity:1}.p1488-g{opacity:0}.p1488-g.p1488-d3{opacity:1}.p1488-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const days = ['L1', 'L2', 'dry', 'L1', 'dry', 'L2']
  const cx = i => 45 + i * 56
  return (
    <>
      <style>{CSS}</style>
      <div className="p1488-wrap">
        <svg className="p1488-svg" viewBox="0 0 360 210" role="img" aria-label="Dry days are assigned to lakes that are about to fill again">
          {days.map((d, i) => (
            <g key={i}>
              <rect x={cx(i) - 25} y="70" width="50" height="40" rx="6" className="p1488-b" />
              <text x={cx(i)} y="90" className="p1488-t">{d}</text>
              <text x={cx(i)} y="126" className="p1488-l">day {i}</text>
            </g>
          ))}
          <g className="p1488-g">
            <text x="180" y="30" className="p1488-t">a full lake must be dried before it rains again</text>
          </g>
          <g className="p1488-g p1488-d1">
            <text x="180" y="30" className="p1488-t">day 2 dries lake 1 before day 3 refills it</text>
            <rect x={cx(2) - 25} y="70" width="50" height="40" rx="6" className="p1488-h" />
            <path d={`M ${cx(0)} 66 Q ${(cx(0) + cx(3)) / 2} 16 ${cx(3)} 66`} fill="none" className="p1488-mst" />
          </g>
          <g className="p1488-g p1488-d2">
            <text x="180" y="30" className="p1488-t">day 4 dries lake 2 before day 5 refills it</text>
            <rect x={cx(4) - 25} y="70" width="50" height="40" rx="6" className="p1488-h" />
            <path d={`M ${cx(1)} 66 Q ${(cx(1) + cx(5)) / 2} 16 ${cx(5)} 66`} fill="none" className="p1488-mst" />
          </g>
          <g className="p1488-g p1488-d3">
            <text x="180" y="30" className="p1488-t">no flood: answer [-1, -1, 1, -1, 2, -1]</text>
            <text x="180" y="176" className="p1488-l">-1 marks a rain day, 1 and 2 are the lakes dried</text>
          </g>
        </svg>
        <div className="p1488-cap">
          <div>Rain fills a lake; a 0 day is a dry day we may use</div>
          <div>Lake 1 is full on day 0; dry day 2 is used before it rains again on day 3</div>
          <div>Lake 2 is full on day 1; dry day 4 is used before it rains again on day 5</div>
          <div>Every lake is dried in time, so no flood happens</div>
        </div>
        <div className="p1488-goal">Goal: dry each full lake on the earliest free dry day before its next rain</div>
      </div>
    </>
  )
}
