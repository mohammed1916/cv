// Overview visual for Problem 1641: Count Sorted Vowel Strings. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1641-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1641-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1641-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1641-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1641-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1641-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1641-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1641-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1641-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1641-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1641-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1641-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1641-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1641-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1641-stack{display:grid;justify-items:center;width:100%}
.p1641-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1641-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1641-s0{animation-name:p1641-s0}.p1641-s1{animation-name:p1641-s1}.p1641-s2{animation-name:p1641-s2}.p1641-s3{animation-name:p1641-s3}
.p1641-f1,.p1641-f2,.p1641-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1641-f1{animation-name:p1641-f1}.p1641-f2{animation-name:p1641-f2}.p1641-f3{animation-name:p1641-f3}
@media (prefers-reduced-motion: reduce){.p1641-wrap *{animation:none!important}.p1641-c{opacity:0}.p1641-c.p1641-s0{opacity:1}.p1641-f1,.p1641-f2,.p1641-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1641-wrap">
        <svg className="p1641-svg" viewBox="0 0 360 125" role="img" aria-label="Each vowel adds the counts to its left">
<text x="90" y="14" className="p1641-d">a</text>
<text x="140" y="14" className="p1641-d">e</text>
<text x="190" y="14" className="p1641-d">i</text>
<text x="240" y="14" className="p1641-d">o</text>
<text x="290" y="14" className="p1641-d">u</text>
<text x="20" y="40" className="p1641-d" style={{textAnchor:"start"}}>length 1</text>
<g className="p1641-box"><rect x="70" y="26" width="40" height="24" rx="6" className="p1641-box"/><text x="90.0" y="38.0" className="p1641-t">1</text></g>
<g className="p1641-box"><rect x="120" y="26" width="40" height="24" rx="6" className="p1641-box"/><text x="140.0" y="38.0" className="p1641-t">1</text></g>
<g className="p1641-box"><rect x="170" y="26" width="40" height="24" rx="6" className="p1641-box"/><text x="190.0" y="38.0" className="p1641-t">1</text></g>
<g className="p1641-box"><rect x="220" y="26" width="40" height="24" rx="6" className="p1641-box"/><text x="240.0" y="38.0" className="p1641-t">1</text></g>
<g className="p1641-box"><rect x="270" y="26" width="40" height="24" rx="6" className="p1641-box"/><text x="290.0" y="38.0" className="p1641-t">1</text></g>
<text x="20" y="74" className="p1641-d" style={{textAnchor:"start"}}>length 2</text>
<g className="p1641-f2"><g className="p1641-box"><rect x="70" y="60" width="40" height="24" rx="6" className="p1641-box"/><text x="90.0" y="72.0" className="p1641-t">1</text></g></g>
<g className="p1641-f2"><g className="p1641-hi"><rect x="120" y="60" width="40" height="24" rx="6" className="p1641-box"/><text x="140.0" y="72.0" className="p1641-t">2</text></g></g>
<g className="p1641-f2"><g className="p1641-hi"><rect x="170" y="60" width="40" height="24" rx="6" className="p1641-box"/><text x="190.0" y="72.0" className="p1641-t">3</text></g></g>
<g className="p1641-f2"><g className="p1641-hi"><rect x="220" y="60" width="40" height="24" rx="6" className="p1641-box"/><text x="240.0" y="72.0" className="p1641-t">4</text></g></g>
<g className="p1641-f2"><g className="p1641-hi"><rect x="270" y="60" width="40" height="24" rx="6" className="p1641-box"/><text x="290.0" y="72.0" className="p1641-t">5</text></g></g>
<g className="p1641-f3"><text x="330" y="72" className="p1641-t">sum 15</text></g>
<text x="20" y="108" className="p1641-d" style={{textAnchor:"start"}}>row sums: 5, then 15</text>
        </svg>
        <div className="p1641-stack">
        <p className="p1641-c p1641-s0">Length 1: each vowel alone is one string, so five ones.</p>
        <p className="p1641-c p1641-s1">Each vowel at length 2 takes the entries to its left in the row above.</p>
        <p className="p1641-c p1641-s2">The row becomes 1, 2, 3, 4, 5: e is 1 plus 1, i is 1 plus 1 plus 1, and so on.</p>
        <p className="p1641-c p1641-s3">Adding the last row gives 15 sorted strings of length 2.</p>
        </div>
        <p className="p1641-goal">Goal: count the non-decreasing vowel strings of a given length with a running row of counts.</p>
      </div>
    </>
  )
}
