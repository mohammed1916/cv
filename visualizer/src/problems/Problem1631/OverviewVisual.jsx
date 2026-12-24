// Overview visual for Problem 1631: Path With Minimum Effort. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1631-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1631-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1631-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1631-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1631-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1631-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1631-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1631-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1631-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1631-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1631-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1631-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1631-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1631-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1631-stack{display:grid;justify-items:center;width:100%}
.p1631-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1631-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1631-s0{animation-name:p1631-s0}.p1631-s1{animation-name:p1631-s1}.p1631-s2{animation-name:p1631-s2}.p1631-s3{animation-name:p1631-s3}
.p1631-f1,.p1631-f2,.p1631-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1631-f1{animation-name:p1631-f1}.p1631-f2{animation-name:p1631-f2}.p1631-f3{animation-name:p1631-f3}
@media (prefers-reduced-motion: reduce){.p1631-wrap *{animation:none!important}.p1631-c{opacity:0}.p1631-c.p1631-s0{opacity:1}.p1631-f1,.p1631-f2,.p1631-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1631-wrap">
        <svg className="p1631-svg" viewBox="0 0 320 200" role="img" aria-label="Grid path where the largest step is the cost">
<g className="p1631-hi"><rect x="40" y="10" width="56" height="40" rx="6" className="p1631-box"/><text x="68.0" y="30.0" className="p1631-t">1</text></g>
<g className="p1631-box"><rect x="110" y="10" width="56" height="40" rx="6" className="p1631-box"/><text x="138.0" y="30.0" className="p1631-t">2</text></g>
<g className="p1631-box"><rect x="180" y="10" width="56" height="40" rx="6" className="p1631-box"/><text x="208.0" y="30.0" className="p1631-t">2</text></g>
<g className="p1631-hi"><rect x="40" y="66" width="56" height="40" rx="6" className="p1631-box"/><text x="68.0" y="86.0" className="p1631-t">3</text></g>
<g className="p1631-box"><rect x="110" y="66" width="56" height="40" rx="6" className="p1631-box"/><text x="138.0" y="86.0" className="p1631-t">8</text></g>
<g className="p1631-box"><rect x="180" y="66" width="56" height="40" rx="6" className="p1631-box"/><text x="208.0" y="86.0" className="p1631-t">2</text></g>
<g className="p1631-hi"><rect x="40" y="122" width="56" height="40" rx="6" className="p1631-box"/><text x="68.0" y="142.0" className="p1631-t">5</text></g>
<g className="p1631-hi"><rect x="110" y="122" width="56" height="40" rx="6" className="p1631-box"/><text x="138.0" y="142.0" className="p1631-t">3</text></g>
<g className="p1631-hi"><rect x="180" y="122" width="56" height="40" rx="6" className="p1631-box"/><text x="208.0" y="142.0" className="p1631-t">5</text></g>
<circle cx="68" cy="56" r="6" className="p1631-hi p1631-s0"/>
<circle cx="68" cy="112" r="6" className="p1631-hi p1631-s1"/>
<circle cx="138" cy="168" r="6" className="p1631-hi p1631-s2"/>
<circle cx="208" cy="168" r="6" className="p1631-hi p1631-s3"/>
        </svg>
        <div className="p1631-stack">
        <p className="p1631-c p1631-s0">Start at the top-left cell with height 1. Each step costs the height difference.</p>
        <p className="p1631-c p1631-s1">Step to height 3: cost 2. The largest step so far is 2.</p>
        <p className="p1631-c p1631-s2">Move along the bottom: steps 2 and 2. The largest is still 2.</p>
        <p className="p1631-c p1631-s3">Reach the bottom-right with largest step 2: that is the answer.</p>
        </div>
        <p className="p1631-goal">Goal: reach the bottom-right cell while keeping the largest single step as small as possible.</p>
      </div>
    </>
  )
}
