// Overview visual for Problem 1483: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1483-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1483-svg{width:100%;max-width:440px;height:auto;display:block}
.p1483-g{opacity:0;animation:p1483-st 8s infinite}
.p1483-d1{animation-delay:2s}.p1483-d2{animation-delay:4s}.p1483-d3{animation-delay:6s}
.p1483-tk{opacity:0;animation:p1483-mv 8s ease-in-out infinite}
.p1483-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1483-cap>div{grid-area:1/1;opacity:0;animation:p1483-st 8s infinite}
.p1483-cap>div:nth-child(2){animation-delay:2s}.p1483-cap>div:nth-child(3){animation-delay:4s}.p1483-cap>div:nth-child(4){animation-delay:6s}
.p1483-goal{color:var(--text);font-weight:600;text-align:center}
.p1483-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1483-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1483-b{fill:var(--surface2);stroke:var(--border)}
.p1483-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1483-e{stroke:var(--border);stroke-width:2}
.p1483-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1483-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1483-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1483-g,.p1483-cap>div,.p1483-tk,.p1483-cur,.p1483-a,.p1483-bb{animation:none!important}.p1483-cap>div{opacity:0}.p1483-cap>div:last-child{opacity:1}.p1483-g{opacity:0}.p1483-g.p1483-d3{opacity:1}.p1483-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
.p1483-cur{animation:p1483-cu 8s infinite}
@keyframes p1483-cu{0%,24%{transform:translate(0,0)}25%,49%{transform:translate(0,-30px)}50%,100%{transform:translate(0,-150px)}}
@media (prefers-reduced-motion: reduce){.p1483-cur{animation:none!important;transform:translate(0,-150px)}}
`

export default function OverviewVisual() {
  const levels = [0, 1, 2, 3, 4, 5]
  const y = L => 180 - 30 * L
  return (
    <>
      <style>{CSS}</style>
      <div className="p1483-wrap">
        <svg className="p1483-svg" viewBox="0 0 360 200" role="img" aria-label="Binary lifting jumps 1 then 4 to reach the fifth ancestor of a node">
          {levels.slice(1).map(L => (
            <line key={'e' + L} x1="150" y1={y(L - 1) - 14} x2="150" y2={y(L) + 14} className="p1483-e" />
          ))}
          {levels.map(L => (
            <g key={L}>
              <circle cx="150" cy={y(L)} r="14" className="p1483-b" />
              <text x="150" y={y(L)} className="p1483-t">{L === 0 ? 'v' : `p${L}`}</text>
            </g>
          ))}
          <g className="p1483-cur">
            <circle cx="150" cy={y(0)} r="8" className="p1483-h" />
          </g>
          <g className="p1483-g">
            <text x="260" y="180" className="p1483-t">k = 5 = 101 in binary</text>
          </g>
          <g className="p1483-g p1483-d1">
            <text x="260" y="150" className="p1483-t">bit 0 is set: jump 1 up</text>
          </g>
          <g className="p1483-g p1483-d2">
            <text x="260" y="60" className="p1483-t">bit 2 is set: jump 4 up</text>
          </g>
          <g className="p1483-g p1483-d3">
            <text x="260" y="30" className="p1483-t">reached p5, the 5th ancestor</text>
          </g>
        </svg>
        <div className="p1483-cap">
          <div>Write k = 5 as bits: 101, so jumps of 1 and 4 are needed</div>
          <div>Jump 1 from v using the precomputed 2^0 table</div>
          <div>Jump 4 from there using the 2^2 table</div>
          <div>The landing node is the 5th ancestor</div>
        </div>
        <div className="p1483-goal">Goal: answer any k-th ancestor with about log k table jumps</div>
      </div>
    </>
  )
}
