// Overview visual for Problem 1475: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1475-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1475-svg{width:100%;max-width:440px;height:auto;display:block}
.p1475-g{opacity:0;animation:p1475-st 8s infinite}
.p1475-d1{animation-delay:2s}.p1475-d2{animation-delay:4s}.p1475-d3{animation-delay:6s}
.p1475-tk{opacity:0;animation:p1475-mv 8s ease-in-out infinite}
.p1475-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1475-cap>div{grid-area:1/1;opacity:0;animation:p1475-st 8s infinite}
.p1475-cap>div:nth-child(2){animation-delay:2s}.p1475-cap>div:nth-child(3){animation-delay:4s}.p1475-cap>div:nth-child(4){animation-delay:6s}
.p1475-goal{color:var(--text);font-weight:600;text-align:center}
.p1475-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1475-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1475-b{fill:var(--surface2);stroke:var(--border)}
.p1475-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1475-e{stroke:var(--border);stroke-width:2}
.p1475-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1475-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1475-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1475-g,.p1475-cap>div,.p1475-tk,.p1475-cur,.p1475-a,.p1475-bb{animation:none!important}.p1475-cap>div{opacity:0}.p1475-cap>div:last-child{opacity:1}.p1475-g{opacity:0}.p1475-g.p1475-d3{opacity:1}.p1475-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const prices = [6, 3, 8, 4, 5]
  const cx = i => 40 + i * 56
  return (
    <>
      <style>{CSS}</style>
      <div className="p1475-wrap">
        <svg className="p1475-svg" viewBox="0 0 360 220" role="img" aria-label="A stack holds prices still waiting for a later smaller price">
          {prices.map((v, i) => (
            <g key={i}>
              <rect x={cx(i) - 22} y="40" width="44" height="28" rx="6" className="p1475-b" />
              <text x={cx(i)} y="54" className="p1475-t">{v}</text>
            </g>
          ))}
          <text x="302" y="36" className="p1475-l">stack</text>
          {[0, 1, 2, 3].map(d => (
            <polygon key={'p' + d} points={`${cx(d)},84 ${cx(d) - 6},96 ${cx(d) + 6},96`} className="p1475-h p1475-g" style={{ animationDelay: `${2 * d}s` }} />
          ))}
          <g className="p1475-g">
            <rect x="280" y="150" width="44" height="22" rx="4" className="p1475-h" />
            <text x="302" y="161" className="p1475-t">6</text>
          </g>
          <g className="p1475-g p1475-d1">
            <text x="40" y="22" className="p1475-t">6 gets 3</text>
            <rect x="280" y="150" width="44" height="22" rx="4" className="p1475-h" />
            <text x="302" y="161" className="p1475-t">3</text>
          </g>
          <g className="p1475-g p1475-d2">
            <rect x="280" y="150" width="44" height="22" rx="4" className="p1475-h" />
            <text x="302" y="161" className="p1475-t">3</text>
            <rect x="280" y="120" width="44" height="22" rx="4" className="p1475-h" />
            <text x="302" y="131" className="p1475-t">8</text>
          </g>
          <g className="p1475-g p1475-d3">
            <text x="152" y="22" className="p1475-t">8 gets 4</text>
            <rect x="280" y="150" width="44" height="22" rx="4" className="p1475-h" />
            <text x="302" y="161" className="p1475-t">3</text>
            <rect x="280" y="120" width="44" height="22" rx="4" className="p1475-h" />
            <text x="302" y="131" className="p1475-t">4</text>
            <rect x="280" y="90" width="44" height="22" rx="4" className="p1475-h" />
            <text x="302" y="101" className="p1475-t">5</text>
            <text x="180" y="200" className="p1475-t">answers: 3 3 4 4 5</text>
          </g>
        </svg>
        <div className="p1475-cap">
          <div>Read 6: nothing is waiting, so push 6</div>
          <div>Read 3: it is at most 6, so 6 gets discount 3 and is popped</div>
          <div>Read 8 pushes; then 4 pops 8 with discount 4</div>
          <div>Read 5: it waits; the stack still holds 3, 4, 5 with no later price</div>
        </div>
        <div className="p1475-goal">Goal: each price gets the first later price no bigger than it</div>
      </div>
    </>
  )
}
