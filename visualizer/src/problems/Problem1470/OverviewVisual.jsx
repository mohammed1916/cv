// Overview visual for Problem 1470: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1470-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1470-svg{width:100%;max-width:440px;height:auto;display:block}
.p1470-g{opacity:0;animation:p1470-st 8s infinite}
.p1470-d1{animation-delay:2s}.p1470-d2{animation-delay:4s}.p1470-d3{animation-delay:6s}
.p1470-tk{opacity:0;animation:p1470-mv 8s ease-in-out infinite}
.p1470-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1470-cap>div{grid-area:1/1;opacity:0;animation:p1470-st 8s infinite}
.p1470-cap>div:nth-child(2){animation-delay:2s}.p1470-cap>div:nth-child(3){animation-delay:4s}.p1470-cap>div:nth-child(4){animation-delay:6s}
.p1470-goal{color:var(--text);font-weight:600;text-align:center}
.p1470-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1470-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1470-b{fill:var(--surface2);stroke:var(--border)}
.p1470-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1470-e{stroke:var(--border);stroke-width:2}
.p1470-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1470-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1470-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1470-g,.p1470-cap>div,.p1470-tk,.p1470-cur,.p1470-a,.p1470-bb{animation:none!important}.p1470-cap>div{opacity:0}.p1470-cap>div:last-child{opacity:1}.p1470-g{opacity:0}.p1470-g.p1470-d3{opacity:1}.p1470-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const xs = [3, 8, 5]
  const ys = [1, 9, 4]
  const outX = k => 44 + k * 52
  const topX = i => 100 + i * 80
  return (
    <>
      <style>{CSS}</style>
      <div className="p1470-wrap">
        <svg className="p1470-svg" viewBox="0 0 360 220" role="img" aria-label="Pairs from the two halves move into alternating output slots">
          <text x="14" y="34" className="p1470-l">x</text>
          <text x="14" y="94" className="p1470-l">y</text>
          <text x="14" y="190" className="p1470-l">out</text>
          {xs.map((v, i) => (
            <g key={'x' + i} transform={`translate(${topX(i)} 34)`}>
              <rect x="-20" y="-14" width="40" height="28" rx="6" className="p1470-b" />
              <text className="p1470-t">{v}</text>
            </g>
          ))}
          {ys.map((v, i) => (
            <g key={'y' + i} transform={`translate(${topX(i)} 94)`}>
              <rect x="-20" y="-14" width="40" height="28" rx="6" className="p1470-b" />
              <text className="p1470-t">{v}</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5].map(k => (
            <rect key={'o' + k} x={outX(k) - 22} y="176" width="44" height="28" rx="6" className="p1470-b" />
          ))}
          {xs.map((v, i) => (
            <g key={'mx' + i} transform={`translate(${topX(i)} 34)`}>
              <g className="p1470-tk" style={{ '--dx': `${-56 + 24 * i}px`, '--dy': '156px', animationDelay: `${2 * i}s` }}>
                <rect x="-20" y="-14" width="40" height="28" rx="6" className="p1470-h" />
                <text className="p1470-t">{v}</text>
              </g>
            </g>
          ))}
          {ys.map((v, i) => (
            <g key={'my' + i} transform={`translate(${topX(i)} 94)`}>
              <g className="p1470-tk" style={{ '--dx': `${-4 + 24 * i}px`, '--dy': '96px', animationDelay: `${2 * i}s` }}>
                <rect x="-20" y="-14" width="40" height="28" rx="6" className="p1470-h" />
                <text className="p1470-t">{v}</text>
              </g>
            </g>
          ))}
        </svg>
        <div className="p1470-cap">
          <div>Read x1 and y1 as the first pair from the two halves</div>
          <div>Place x1 in slot 1, then y1 in slot 2</div>
          <div>Each next pair fills the next two output slots</div>
          <div>Output is x1, y1, x2, y2, x3, y3</div>
        </div>
        <div className="p1470-goal">Goal: rebuild the array as x1, y1, x2, y2, ... from the two halves</div>
      </div>
    </>
  )
}
