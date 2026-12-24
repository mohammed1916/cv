// Overview visual for Problem 1636: Sort Array by Increasing Frequency. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1636-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1636-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1636-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1636-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1636-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1636-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1636-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1636-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1636-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1636-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1636-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1636-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1636-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1636-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1636-stack{display:grid;justify-items:center;width:100%}
.p1636-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1636-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1636-s0{animation-name:p1636-s0}.p1636-s1{animation-name:p1636-s1}.p1636-s2{animation-name:p1636-s2}.p1636-s3{animation-name:p1636-s3}
.p1636-f1,.p1636-f2,.p1636-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1636-f1{animation-name:p1636-f1}.p1636-f2{animation-name:p1636-f2}.p1636-f3{animation-name:p1636-f3}
@media (prefers-reduced-motion: reduce){.p1636-wrap *{animation:none!important}.p1636-c{opacity:0}.p1636-c.p1636-s0{opacity:1}.p1636-f1,.p1636-f2,.p1636-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1636-wrap">
        <svg className="p1636-svg" viewBox="0 0 400 150" role="img" aria-label="Count, order, then expand">
<g className="p1636-box"><rect x="20" y="6" width="44" height="30" rx="6" className="p1636-box"/><text x="42.0" y="21.0" className="p1636-t">5</text></g>
<g className="p1636-box"><rect x="70" y="6" width="44" height="30" rx="6" className="p1636-box"/><text x="92.0" y="21.0" className="p1636-t">5</text></g>
<g className="p1636-box"><rect x="120" y="6" width="44" height="30" rx="6" className="p1636-box"/><text x="142.0" y="21.0" className="p1636-t">7</text></g>
<g className="p1636-box"><rect x="170" y="6" width="44" height="30" rx="6" className="p1636-box"/><text x="192.0" y="21.0" className="p1636-t">9</text></g>
<g className="p1636-box"><rect x="220" y="6" width="44" height="30" rx="6" className="p1636-box"/><text x="242.0" y="21.0" className="p1636-t">9</text></g>
<g className="p1636-box"><rect x="270" y="6" width="44" height="30" rx="6" className="p1636-box"/><text x="292.0" y="21.0" className="p1636-t">9</text></g>
<g className="p1636-box"><rect x="320" y="6" width="44" height="30" rx="6" className="p1636-box"/><text x="342.0" y="21.0" className="p1636-t">4</text></g>
<text x="10" y="56" className="p1636-d" style={{textAnchor:"start"}}>count</text>
<g className="p1636-f1"><g className="p1636-hi"><rect x="20" y="62" width="80" height="30" rx="6" className="p1636-box"/><text x="60.0" y="77.0" className="p1636-t">7 x1</text></g></g>
<g className="p1636-f1"><g className="p1636-hi"><rect x="110" y="62" width="80" height="30" rx="6" className="p1636-box"/><text x="150.0" y="77.0" className="p1636-t">4 x1</text></g></g>
<g className="p1636-f1"><g className="p1636-hi"><rect x="200" y="62" width="80" height="30" rx="6" className="p1636-box"/><text x="240.0" y="77.0" className="p1636-t">5 x2</text></g></g>
<g className="p1636-f1"><g className="p1636-hi"><rect x="290" y="62" width="80" height="30" rx="6" className="p1636-box"/><text x="330.0" y="77.0" className="p1636-t">9 x3</text></g></g>
<g className="p1636-f2"><g className="p1636-hi"><rect x="20" y="104" width="44" height="30" rx="6" className="p1636-box"/><text x="42.0" y="119.0" className="p1636-t">7</text></g></g>
<g className="p1636-f2"><g className="p1636-hi"><rect x="70" y="104" width="44" height="30" rx="6" className="p1636-box"/><text x="92.0" y="119.0" className="p1636-t">4</text></g></g>
<g className="p1636-f2"><g className="p1636-hi"><rect x="120" y="104" width="44" height="30" rx="6" className="p1636-box"/><text x="142.0" y="119.0" className="p1636-t">5</text></g></g>
<g className="p1636-f2"><g className="p1636-hi"><rect x="170" y="104" width="44" height="30" rx="6" className="p1636-box"/><text x="192.0" y="119.0" className="p1636-t">5</text></g></g>
<g className="p1636-f2"><g className="p1636-hi"><rect x="220" y="104" width="44" height="30" rx="6" className="p1636-box"/><text x="242.0" y="119.0" className="p1636-t">9</text></g></g>
<g className="p1636-f2"><g className="p1636-hi"><rect x="270" y="104" width="44" height="30" rx="6" className="p1636-box"/><text x="292.0" y="119.0" className="p1636-t">9</text></g></g>
<g className="p1636-f2"><g className="p1636-hi"><rect x="320" y="104" width="44" height="30" rx="6" className="p1636-box"/><text x="342.0" y="119.0" className="p1636-t">9</text></g></g>
<text x="10" y="124" className="p1636-d p1636-f3" style={{textAnchor:"start"}}>result</text>
        </svg>
        <div className="p1636-stack">
        <p className="p1636-c p1636-s0">Count each value: 5 twice, 9 three times, 7 and 4 once.</p>
        <p className="p1636-c p1636-s1">Order by count, rarer first. Ties put the larger value first: 7, 4, 5, 9.</p>
        <p className="p1636-c p1636-s2">Write each value out as many times as it appeared.</p>
        <p className="p1636-c p1636-s3">The expanded list is the answer: 7, 4, 5, 5, 9, 9, 9.</p>
        </div>
        <p className="p1636-goal">Goal: reorder the values so the rarer ones come first, grouping equal values together.</p>
      </div>
    </>
  )
}
