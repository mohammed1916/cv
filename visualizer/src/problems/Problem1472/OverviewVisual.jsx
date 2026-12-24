// Overview visual for Problem 1472: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1472-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1472-svg{width:100%;max-width:440px;height:auto;display:block}
.p1472-g{opacity:0;animation:p1472-st 8s infinite}
.p1472-d1{animation-delay:2s}.p1472-d2{animation-delay:4s}.p1472-d3{animation-delay:6s}
.p1472-tk{opacity:0;animation:p1472-mv 8s ease-in-out infinite}
.p1472-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1472-cap>div{grid-area:1/1;opacity:0;animation:p1472-st 8s infinite}
.p1472-cap>div:nth-child(2){animation-delay:2s}.p1472-cap>div:nth-child(3){animation-delay:4s}.p1472-cap>div:nth-child(4){animation-delay:6s}
.p1472-goal{color:var(--text);font-weight:600;text-align:center}
.p1472-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1472-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1472-b{fill:var(--surface2);stroke:var(--border)}
.p1472-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1472-e{stroke:var(--border);stroke-width:2}
.p1472-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1472-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1472-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1472-g,.p1472-cap>div,.p1472-tk,.p1472-cur,.p1472-a,.p1472-bb{animation:none!important}.p1472-cap>div{opacity:0}.p1472-cap>div:last-child{opacity:1}.p1472-g{opacity:0}.p1472-g.p1472-d3{opacity:1}.p1472-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
.p1472-cur{animation:p1472-cu 8s infinite}
@keyframes p1472-cu{0%,24%{transform:translate(0,0)}25%,49%{transform:translate(120px,0)}50%,74%{transform:translate(0,0)}75%,100%{transform:translate(120px,0)}}
.p1472-a{animation:p1472-ka 8s infinite;opacity:0}
@keyframes p1472-ka{0%,24%{opacity:0}25%,74%{opacity:1}75%,100%{opacity:0}}
.p1472-bb{animation:p1472-kb 8s infinite;opacity:0}
@keyframes p1472-kb{0%,74%{opacity:0}75%,100%{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1472-wrap">
        <svg className="p1472-svg" viewBox="0 0 360 170" role="img" aria-label="A cursor moves through stored pages; visiting drops the forward pages">
          <rect x="44" y="34" width="72" height="32" rx="6" className="p1472-b" />
          <text x="80" y="50" className="p1472-t">home</text>
          <rect x="164" y="34" width="72" height="32" rx="6" className="p1472-b p1472-a" />
          <text x="200" y="50" className="p1472-t p1472-a">A</text>
          <rect x="164" y="34" width="72" height="32" rx="6" className="p1472-h p1472-bb" />
          <text x="200" y="50" className="p1472-t p1472-bb">B</text>
          <g className="p1472-cur">
            <polygon points="80,80 74,92 86,92" className="p1472-h" />
          </g>
          <g className="p1472-g">
            <text x="180" y="130" className="p1472-t">[home]</text>
          </g>
          <g className="p1472-g p1472-d1">
            <text x="180" y="130" className="p1472-t">[home, A]</text>
          </g>
          <g className="p1472-g p1472-d2">
            <text x="180" y="130" className="p1472-t">[home, A] cursor back on home</text>
          </g>
          <g className="p1472-g p1472-d3">
            <text x="180" y="130" className="p1472-t">[home, B]</text>
          </g>
        </svg>
        <div className="p1472-cap">
          <div>Start: history is [home] and the cursor sits on home</div>
          <div>visit A: A is appended after the cursor</div>
          <div>back 1: the cursor returns to home</div>
          <div>visit B: forward page A is dropped and B takes its place</div>
        </div>
        <div className="p1472-goal">Goal: back and forward land on stored pages, clamped at the ends</div>
      </div>
    </>
  )
}
