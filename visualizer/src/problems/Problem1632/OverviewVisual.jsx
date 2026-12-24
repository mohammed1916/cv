// Overview visual for Problem 1632: Rank Transform of a Matrix. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1632-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1632-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1632-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1632-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1632-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1632-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1632-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1632-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1632-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1632-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1632-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1632-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1632-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1632-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1632-stack{display:grid;justify-items:center;width:100%}
.p1632-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1632-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1632-s0{animation-name:p1632-s0}.p1632-s1{animation-name:p1632-s1}.p1632-s2{animation-name:p1632-s2}.p1632-s3{animation-name:p1632-s3}
.p1632-f1,.p1632-f2,.p1632-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1632-f1{animation-name:p1632-f1}.p1632-f2{animation-name:p1632-f2}.p1632-f3{animation-name:p1632-f3}
@media (prefers-reduced-motion: reduce){.p1632-wrap *{animation:none!important}.p1632-c{opacity:0}.p1632-c.p1632-s0{opacity:1}.p1632-f1,.p1632-f2,.p1632-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1632-wrap">
        <svg className="p1632-svg" viewBox="0 0 300 170" role="img" aria-label="Equal values share a rank group">
<g className="p1632-box"><rect x="60" y="20" width="90" height="50" rx="6" className="p1632-box"/><text x="105.0" y="45.0" className="p1632-t">2</text></g>
<g className="p1632-box"><rect x="180" y="20" width="90" height="50" rx="6" className="p1632-box"/><text x="225.0" y="45.0" className="p1632-t">4</text></g>
<g className="p1632-box"><rect x="60" y="90" width="90" height="50" rx="6" className="p1632-box"/><text x="105.0" y="115.0" className="p1632-t">4</text></g>
<g className="p1632-box"><rect x="180" y="90" width="90" height="50" rx="6" className="p1632-box"/><text x="225.0" y="115.0" className="p1632-t">3</text></g>
<text x="138" y="32" className="p1632-f1 p1632-t" style={{fill:"var(--primary)"}}>1</text>
<text x="258" y="102" className="p1632-f2 p1632-t" style={{fill:"var(--primary)"}}>1</text>
<text x="258" y="32" className="p1632-f3 p1632-t" style={{fill:"var(--primary)"}}>2</text>
<text x="138" y="102" className="p1632-f3 p1632-t" style={{fill:"var(--primary)"}}>2</text>
        </svg>
        <div className="p1632-stack">
        <p className="p1632-c p1632-s0">Sort the cells by value. Equal values form one group.</p>
        <p className="p1632-c p1632-s1">Value 2 has no smaller value in its row or column, so its rank is 1.</p>
        <p className="p1632-c p1632-s2">Value 3 is also alone in its row and column, so its rank is 1.</p>
        <p className="p1632-c p1632-s3">Each 4 sees a row or column already ranked 1, so each becomes 2.</p>
        </div>
        <p className="p1632-goal">Goal: give every cell the smallest rank that keeps row and column order consistent.</p>
      </div>
    </>
  )
}
