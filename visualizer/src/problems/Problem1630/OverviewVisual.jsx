// Overview visual for Problem 1630: Arithmetic Subarrays. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1630-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1630-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1630-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1630-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1630-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1630-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1630-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1630-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1630-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1630-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1630-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1630-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1630-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1630-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1630-stack{display:grid;justify-items:center;width:100%}
.p1630-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1630-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1630-s0{animation-name:p1630-s0}.p1630-s1{animation-name:p1630-s1}.p1630-s2{animation-name:p1630-s2}.p1630-s3{animation-name:p1630-s3}
.p1630-f1,.p1630-f2,.p1630-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1630-f1{animation-name:p1630-f1}.p1630-f2{animation-name:p1630-f2}.p1630-f3{animation-name:p1630-f3}
@media (prefers-reduced-motion: reduce){.p1630-wrap *{animation:none!important}.p1630-c{opacity:0}.p1630-c.p1630-s0{opacity:1}.p1630-f1,.p1630-f2,.p1630-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1630-wrap">
        <svg className="p1630-svg" viewBox="0 0 380 150" role="img" aria-label="Slice, sort, compare gaps">
<g className="p1630-hi"><rect x="20" y="10" width="56" height="34" rx="6" className="p1630-hi"/><text x="48.0" y="27.0" className="p1630-t">4</text></g>
<g className="p1630-hi"><rect x="90" y="10" width="56" height="34" rx="6" className="p1630-hi"/><text x="118.0" y="27.0" className="p1630-t">14</text></g>
<g className="p1630-hi"><rect x="160" y="10" width="56" height="34" rx="6" className="p1630-hi"/><text x="188.0" y="27.0" className="p1630-t">9</text></g>
<g className="p1630-box"><rect x="230" y="10" width="56" height="34" rx="6" className="p1630-box"/><text x="258.0" y="27.0" className="p1630-t">19</text></g>
<g className="p1630-box"><rect x="300" y="10" width="56" height="34" rx="6" className="p1630-box"/><text x="328.0" y="27.0" className="p1630-t">1</text></g>
<text x="100" y="56" className="p1630-d">slice l..r</text>
<g className="p1630-f1"><g className="p1630-f1"><rect x="20" y="80" width="56" height="34" rx="6" className="p1630-box"/><text x="48.0" y="97.0" className="p1630-t">4</text></g>
<g className="p1630-f1"><rect x="90" y="80" width="56" height="34" rx="6" className="p1630-box"/><text x="118.0" y="97.0" className="p1630-t">9</text></g>
<g className="p1630-f1"><rect x="160" y="80" width="56" height="34" rx="6" className="p1630-box"/><text x="188.0" y="97.0" className="p1630-t">14</text></g></g>
<g className="p1630-f2"><text x="48" y="104" className="p1630-d">gap 5</text><text x="118" y="104" className="p1630-d">gap 5</text></g>
<g className="p1630-f3"><rect x="140" y="124" width="96" height="22" rx="11" className="p1630-hi"/><text x="188" y="135" className="p1630-t">all equal: true</text></g>
        </svg>
        <div className="p1630-stack">
        <p className="p1630-c p1630-s0">Take the slice from index l to index r, both included.</p>
        <p className="p1630-c p1630-s1">Sort a copy of the slice: 4, 9, 14. The original array stays unchanged.</p>
        <p className="p1630-c p1630-s2">Check each neighbouring gap: 9 minus 4 and 14 minus 9 are both 5.</p>
        <p className="p1630-c p1630-s3">Every gap matches, so this query answers true.</p>
        </div>
        <p className="p1630-goal">Goal: for each query, say whether its slice can be arranged as an evenly spaced run.</p>
      </div>
    </>
  )
}
