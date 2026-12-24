// Overview visual for Problem 1487: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1487-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1487-svg{width:100%;max-width:440px;height:auto;display:block}
.p1487-g{opacity:0;animation:p1487-st 8s infinite}
.p1487-d1{animation-delay:2s}.p1487-d2{animation-delay:4s}.p1487-d3{animation-delay:6s}
.p1487-tk{opacity:0;animation:p1487-mv 8s ease-in-out infinite}
.p1487-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1487-cap>div{grid-area:1/1;opacity:0;animation:p1487-st 8s infinite}
.p1487-cap>div:nth-child(2){animation-delay:2s}.p1487-cap>div:nth-child(3){animation-delay:4s}.p1487-cap>div:nth-child(4){animation-delay:6s}
.p1487-goal{color:var(--text);font-weight:600;text-align:center}
.p1487-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1487-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1487-b{fill:var(--surface2);stroke:var(--border)}
.p1487-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1487-e{stroke:var(--border);stroke-width:2}
.p1487-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1487-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1487-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1487-g,.p1487-cap>div,.p1487-tk,.p1487-cur,.p1487-a,.p1487-bb{animation:none!important}.p1487-cap>div{opacity:0}.p1487-cap>div:last-child{opacity:1}.p1487-g{opacity:0}.p1487-g.p1487-d3{opacity:1}.p1487-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const reqs = ['gta', 'gta(1)', 'gta', 'avalon']
  const cx = i => 60 + i * 80
  return (
    <>
      <style>{CSS}</style>
      <div className="p1487-wrap">
        <svg className="p1487-svg" viewBox="0 0 360 210" role="img" aria-label="Duplicate requested names receive the smallest free numeric suffix">
          <text x="14" y="36" className="p1487-l">requests</text>
          <text x="14" y="146" className="p1487-l">assigned</text>
          {reqs.map((r, i) => (
            <g key={i}>
              <rect x={cx(i) - 34} y="44" width="68" height="28" rx="6" className="p1487-b" />
              <text x={cx(i)} y="58" className="p1487-t">{r}</text>
              <rect x={cx(i) - 34} y="150" width="68" height="28" rx="6" className="p1487-b" />
            </g>
          ))}
          <g className="p1487-g">
            <text x="180" y="100" className="p1487-t">reserved: none yet</text>
          </g>
          <g className="p1487-g p1487-d1">
            <rect x="26" y="150" width="68" height="28" rx="6" className="p1487-h" />
            <text x="60" y="164" className="p1487-t">gta</text>
            <rect x="106" y="150" width="68" height="28" rx="6" className="p1487-h" />
            <text x="140" y="164" className="p1487-t">gta(1)</text>
            <text x="180" y="100" className="p1487-t">gta and gta(1) are reserved</text>
          </g>
          <g className="p1487-g p1487-d2">
            <rect x="186" y="150" width="68" height="28" rx="6" className="p1487-h" />
            <text x="220" y="164" className="p1487-t">gta(2)</text>
            <text x="180" y="100" className="p1487-t">gta taken, gta(1) taken, gta(2) free</text>
          </g>
          <g className="p1487-g p1487-d3">
            <rect x="266" y="150" width="68" height="28" rx="6" className="p1487-h" />
            <text x="300" y="164" className="p1487-t">avalon</text>
            <text x="180" y="100" className="p1487-t">all four final names are unique</text>
          </g>
        </svg>
        <div className="p1487-cap">
          <div>Reserve names in request order; nothing is taken yet</div>
          <div>gta is free, and gta(1) is free too</div>
          <div>The third gta is taken, so probe gta(1), then gta(2)</div>
          <div>avalon is free and every output name is unique</div>
        </div>
        <div className="p1487-goal">Goal: give each request the original name, or the smallest free numbered variant</div>
      </div>
    </>
  )
}
