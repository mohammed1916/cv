// Overview visual for Problem 1477: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1477-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1477-svg{width:100%;max-width:440px;height:auto;display:block}
.p1477-g{opacity:0;animation:p1477-st 8s infinite}
.p1477-d1{animation-delay:2s}.p1477-d2{animation-delay:4s}.p1477-d3{animation-delay:6s}
.p1477-tk{opacity:0;animation:p1477-mv 8s ease-in-out infinite}
.p1477-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1477-cap>div{grid-area:1/1;opacity:0;animation:p1477-st 8s infinite}
.p1477-cap>div:nth-child(2){animation-delay:2s}.p1477-cap>div:nth-child(3){animation-delay:4s}.p1477-cap>div:nth-child(4){animation-delay:6s}
.p1477-goal{color:var(--text);font-weight:600;text-align:center}
.p1477-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1477-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1477-b{fill:var(--surface2);stroke:var(--border)}
.p1477-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1477-e{stroke:var(--border);stroke-width:2}
.p1477-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1477-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1477-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1477-g,.p1477-cap>div,.p1477-tk,.p1477-cur,.p1477-a,.p1477-bb{animation:none!important}.p1477-cap>div{opacity:0}.p1477-cap>div:last-child{opacity:1}.p1477-g{opacity:0}.p1477-g.p1477-d3{opacity:1}.p1477-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const arr = [1, 2, 3, 1, 2, 3, 1]
  const cx = i => 40 + i * 44
  const win = (a, len, cls) => (
    <rect x={20 + 44 * a - 2} y="62" width={44 * len - 4 + 4} height="56" rx="6" className={cls} fill="none" />
  )
  return (
    <>
      <style>{CSS}</style>
      <div className="p1477-wrap">
        <svg className="p1477-svg" viewBox="0 0 360 170" role="img" aria-label="Windows with the target sum are found and paired with the best window before them">
          {arr.map((v, i) => (
            <g key={i}>
              <rect x={cx(i) - 20} y="70" width="40" height="40" rx="5" className="p1477-b" />
              <text x={cx(i)} y="90" className="p1477-t">{v}</text>
            </g>
          ))}
          <g className="p1477-g">
            {win(0, 2, 'p1477-mst')}
            <text x="100" y="140" className="p1477-t">[1, 2] sum 3, length 2</text>
          </g>
          <g className="p1477-g p1477-d1">
            {win(2, 1, 'p1477-mst')}
            <text x="100" y="140" className="p1477-t">[3] sum 3, length 1: shorter</text>
          </g>
          <g className="p1477-g p1477-d2">
            {win(3, 2, 'p1477-mst')}
            <text x="100" y="140" className="p1477-t">[1, 2] later: not shorter than the best</text>
          </g>
          <g className="p1477-g p1477-d3">
            {win(2, 1, 'p1477-mst')}
            {win(5, 1, 'p1477-mst')}
            <text x="180" y="140" className="p1477-t">best pair: 1 + 1 = 2</text>
          </g>
        </svg>
        <div className="p1477-cap">
          <div>Scan from the left: [1, 2] sums to 3 with length 2</div>
          <div>[3] also sums to 3, with length 1, so it is the shorter window</div>
          <div>Later windows are compared with the shortest one seen before them</div>
          <div>Pair two windows that do not overlap: 1 + 1 = 2</div>
        </div>
        <div className="p1477-goal">Goal: the least total length of two non-overlapping windows that each sum to the target</div>
      </div>
    </>
  )
}
