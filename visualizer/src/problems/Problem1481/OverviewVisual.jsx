// Overview visual for Problem 1481: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1481-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1481-svg{width:100%;max-width:440px;height:auto;display:block}
.p1481-g{opacity:0;animation:p1481-st 8s infinite}
.p1481-d1{animation-delay:2s}.p1481-d2{animation-delay:4s}.p1481-d3{animation-delay:6s}
.p1481-tk{opacity:0;animation:p1481-mv 8s ease-in-out infinite}
.p1481-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1481-cap>div{grid-area:1/1;opacity:0;animation:p1481-st 8s infinite}
.p1481-cap>div:nth-child(2){animation-delay:2s}.p1481-cap>div:nth-child(3){animation-delay:4s}.p1481-cap>div:nth-child(4){animation-delay:6s}
.p1481-goal{color:var(--text);font-weight:600;text-align:center}
.p1481-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1481-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1481-b{fill:var(--surface2);stroke:var(--border)}
.p1481-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1481-e{stroke:var(--border);stroke-width:2}
.p1481-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1481-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1481-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1481-g,.p1481-cap>div,.p1481-tk,.p1481-cur,.p1481-a,.p1481-bb{animation:none!important}.p1481-cap>div{opacity:0}.p1481-cap>div:last-child{opacity:1}.p1481-g{opacity:0}.p1481-g.p1481-d3{opacity:1}.p1481-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const unsorted = [['A', 4], ['B', 2], ['C', 1], ['D', 1]]
  const sorted = [['C', 1], ['D', 1], ['B', 2], ['A', 4]]
  const bar = (name, count, x, cls) => (
    <g key={name + x} className={cls}>
      <rect x={x - 20} y={170 - count * 22} width="40" height={count * 22} rx="4" className="p1481-h" />
      <text x={x} y={186} className="p1481-t">{name}</text>
      <text x={x} y={170 - count * 22 - 8} className="p1481-t">{count}</text>
    </g>
  )
  return (
    <>
      <style>{CSS}</style>
      <div className="p1481-wrap">
        <svg className="p1481-svg" viewBox="0 0 360 200" role="img" aria-label="Value counts are sorted and the smallest groups are removed first">
          <line x1="20" y1="170" x2="340" y2="170" className="p1481-e" />
          <g className="p1481-g">
            <text x="180" y="22" className="p1481-t">count each value: A 4, B 2, C 1, D 1</text>
            {unsorted.map(([n, c], i) => bar(n, c, 60 + 80 * i, ''))}
          </g>
          <g className="p1481-g p1481-d1">
            <text x="180" y="22" className="p1481-t">sort counts: smallest first</text>
            {sorted.map(([n, c], i) => bar(n, c, 60 + 80 * i, ''))}
          </g>
          <g className="p1481-g p1481-d2">
            <text x="180" y="22" className="p1481-t">remove all C and D: k 3 becomes 1</text>
            {bar('B', 2, 220, '')}
            {bar('A', 4, 300, '')}
          </g>
          <g className="p1481-g p1481-d3">
            <text x="180" y="22" className="p1481-t">B needs 2 removals, only 1 is left: stop</text>
            {bar('B', 2, 220, '')}
            {bar('A', 4, 300, '')}
            <text x="180" y="100" className="p1481-t">distinct values left: 2</text>
          </g>
        </svg>
        <div className="p1481-cap">
          <div>Count how many times each value appears</div>
          <div>Sort the counts from smallest to largest</div>
          <div>Remove the smallest groups whole while k covers them</div>
          <div>The next group needs more removals than k has, so stop</div>
        </div>
        <div className="p1481-goal">Goal: remove exactly k items to leave the fewest distinct values</div>
      </div>
    </>
  )
}
