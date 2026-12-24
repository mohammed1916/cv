// Overview visual for Problem 1480: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1480-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1480-svg{width:100%;max-width:440px;height:auto;display:block}
.p1480-g{opacity:0;animation:p1480-st 8s infinite}
.p1480-d1{animation-delay:2s}.p1480-d2{animation-delay:4s}.p1480-d3{animation-delay:6s}
.p1480-tk{opacity:0;animation:p1480-mv 8s ease-in-out infinite}
.p1480-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1480-cap>div{grid-area:1/1;opacity:0;animation:p1480-st 8s infinite}
.p1480-cap>div:nth-child(2){animation-delay:2s}.p1480-cap>div:nth-child(3){animation-delay:4s}.p1480-cap>div:nth-child(4){animation-delay:6s}
.p1480-goal{color:var(--text);font-weight:600;text-align:center}
.p1480-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1480-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1480-b{fill:var(--surface2);stroke:var(--border)}
.p1480-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1480-e{stroke:var(--border);stroke-width:2}
.p1480-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1480-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1480-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1480-g,.p1480-cap>div,.p1480-tk,.p1480-cur,.p1480-a,.p1480-bb{animation:none!important}.p1480-cap>div{opacity:0}.p1480-cap>div:last-child{opacity:1}.p1480-g{opacity:0}.p1480-g.p1480-d3{opacity:1}.p1480-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const xs = [2, 4, 1, 3]
  const outs = [2, 6, 7, 10]
  const cx = i => 50 + i * 70
  const status = ['0 + 2 = 2', '2 + 4 = 6', '6 + 1 = 7', '7 + 3 = 10']
  const cls = ['p1480-g', 'p1480-g p1480-d1', 'p1480-g p1480-d2', 'p1480-g p1480-d3']
  return (
    <>
      <style>{CSS}</style>
      <div className="p1480-wrap">
        <svg className="p1480-svg" viewBox="0 0 360 200" role="img" aria-label="A running total grows as each value is added">
          {xs.map((v, i) => (
            <g key={'x' + i}>
              <rect x={cx(i) - 22} y="40" width="44" height="28" rx="6" className="p1480-b" />
              <text x={cx(i)} y="54" className="p1480-t">{v}</text>
              <rect x={cx(i) - 22} y="130" width="44" height="28" rx="6" className="p1480-b" />
            </g>
          ))}
          <text x="14" y="58" className="p1480-l">in</text>
          <text x="14" y="148" className="p1480-l">out</text>
          {outs.map((o, i) => (
            <g key={'o' + i} className={cls[i]}>
              <rect x={cx(i) - 22} y="130" width="44" height="28" rx="6" className="p1480-h" />
              <text x={cx(i)} y="144" className="p1480-t">{o}</text>
              <polygon points={`${cx(i)},78 ${cx(i) - 6},88 ${cx(i) + 6},88`} className="p1480-h" />
            </g>
          ))}
          {status.map((s, i) => (
            <text key={'s' + i} x="180" y="186" className={`p1480-t ${cls[i]}`}>{s}</text>
          ))}
        </svg>
        <div className="p1480-cap">
          <div>The running sum starts at 0; the pointer reads the first value 2</div>
          <div>Add 4 to the running sum: store 6 at this position</div>
          <div>Add 1: store 7</div>
          <div>Add 3: store 10, so each position holds the sum up to it</div>
        </div>
        <div className="p1480-goal">Goal: every position holds the sum of all values up to and including it</div>
      </div>
    </>
  )
}
