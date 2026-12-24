// Overview visual for Problem 1634: Add Two Polynomials as Linked Lists. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1634-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1634-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1634-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1634-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1634-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1634-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1634-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1634-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1634-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1634-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1634-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1634-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1634-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1634-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1634-stack{display:grid;justify-items:center;width:100%}
.p1634-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1634-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1634-s0{animation-name:p1634-s0}.p1634-s1{animation-name:p1634-s1}.p1634-s2{animation-name:p1634-s2}.p1634-s3{animation-name:p1634-s3}
.p1634-f1,.p1634-f2,.p1634-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1634-f1{animation-name:p1634-f1}.p1634-f2{animation-name:p1634-f2}.p1634-f3{animation-name:p1634-f3}
@media (prefers-reduced-motion: reduce){.p1634-wrap *{animation:none!important}.p1634-c{opacity:0}.p1634-c.p1634-s0{opacity:1}.p1634-f1,.p1634-f2,.p1634-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1634-wrap">
        <svg className="p1634-svg" viewBox="0 0 360 180" role="img" aria-label="Two pointers merge terms by power">
<text x="10" y="30" className="p1634-d" style={{textAnchor:"start"}}>poly1</text>
<g className="p1634-box"><rect x="70" y="14" width="80" height="32" rx="6" className="p1634-box"/><text x="110.0" y="30.0" className="p1634-t">3x^4</text></g>
<g className="p1634-box"><rect x="160" y="14" width="80" height="32" rx="6" className="p1634-box"/><text x="200.0" y="30.0" className="p1634-t">2x</text></g>
<text x="10" y="70" className="p1634-d" style={{textAnchor:"start"}}>poly2</text>
<g className="p1634-box"><rect x="70" y="54" width="80" height="32" rx="6" className="p1634-box"/><text x="110.0" y="70.0" className="p1634-t">-3x^4</text></g>
<g className="p1634-box"><rect x="160" y="54" width="80" height="32" rx="6" className="p1634-box"/><text x="200.0" y="70.0" className="p1634-t">5</text></g>
<text x="70" y="104" className="p1634-t p1634-s0">i at first term</text>
<text x="160" y="104" className="p1634-t p1634-s2">i moved to 2x</text>
<text x="250" y="124" className="p1634-t p1634-s0">j at first term</text>
<text x="250" y="124" className="p1634-t p1634-s2">j moved to 5</text>
<text x="10" y="150" className="p1634-d" style={{textAnchor:"start"}}>result</text>
<g className="p1634-f2"><g className="p1634-hi"><rect x="70" y="136" width="80" height="30" rx="6" className="p1634-box"/><text x="110.0" y="151.0" className="p1634-t">2x</text></g></g>
<g className="p1634-f3"><g className="p1634-hi"><rect x="160" y="136" width="80" height="30" rx="6" className="p1634-box"/><text x="200.0" y="151.0" className="p1634-t">5</text></g></g>
        </svg>
        <div className="p1634-stack">
        <p className="p1634-c p1634-s0">Both pointers start at the highest power of each list, here power 4.</p>
        <p className="p1634-c p1634-s1">Powers match at 4: 3 plus -3 is 0, so the term is dropped.</p>
        <p className="p1634-c p1634-s2">Heads are now power 1 and power 0. The higher power 1 is copied: 2x.</p>
        <p className="p1634-c p1634-s3">One list is used up. The rest is copied: 5. Result 2x + 5.</p>
        </div>
        <p className="p1634-goal">Goal: walk both term lists in power order, merging equal powers and dropping zero sums.</p>
      </div>
    </>
  )
}
