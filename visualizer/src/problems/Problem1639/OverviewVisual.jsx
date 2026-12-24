// Overview visual for Problem 1639: Number of Ways to Form a Target String. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1639-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1639-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1639-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1639-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1639-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1639-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1639-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1639-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1639-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1639-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1639-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1639-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1639-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1639-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1639-stack{display:grid;justify-items:center;width:100%}
.p1639-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1639-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1639-s0{animation-name:p1639-s0}.p1639-s1{animation-name:p1639-s1}.p1639-s2{animation-name:p1639-s2}.p1639-s3{animation-name:p1639-s3}
.p1639-f1,.p1639-f2,.p1639-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1639-f1{animation-name:p1639-f1}.p1639-f2{animation-name:p1639-f2}.p1639-f3{animation-name:p1639-f3}
@media (prefers-reduced-motion: reduce){.p1639-wrap *{animation:none!important}.p1639-c{opacity:0}.p1639-c.p1639-s0{opacity:1}.p1639-f1,.p1639-f2,.p1639-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1639-wrap">
        <svg className="p1639-svg" viewBox="0 0 320 150" role="img" aria-label="Columns of words and a DP count per prefix">
<text x="60" y="14" className="p1639-d">col 0</text><text x="150" y="14" className="p1639-d">col 1</text><text x="240" y="14" className="p1639-d">col 2</text>
<g className="p1639-f1"><rect x="40" y="22" width="40" height="26" rx="6" className="p1639-box"/><text x="60.0" y="35.0" className="p1639-t">a</text></g>
<g className="p1639-box"><rect x="40" y="52" width="40" height="26" rx="6" className="p1639-box"/><text x="60.0" y="65.0" className="p1639-t">b</text></g>
<g className="p1639-box"><rect x="130" y="22" width="40" height="26" rx="6" className="p1639-box"/><text x="150.0" y="35.0" className="p1639-t">c</text></g>
<g className="p1639-box"><rect x="130" y="52" width="40" height="26" rx="6" className="p1639-box"/><text x="150.0" y="65.0" className="p1639-t">c</text></g>
<g className="p1639-f2"><rect x="220" y="22" width="40" height="26" rx="6" className="p1639-box"/><text x="240.0" y="35.0" className="p1639-t">b</text></g>
<g className="p1639-box"><rect x="220" y="52" width="40" height="26" rx="6" className="p1639-box"/><text x="240.0" y="65.0" className="p1639-t">c</text></g>
<text x="20" y="104" className="p1639-d" style={{textAnchor:"start"}}>dp for prefix of ab</text>
<g className="p1639-box"><rect x="100" y="116" width="50" height="26" rx="6" className="p1639-box"/><text x="125.0" y="129.0" className="p1639-t">1 ways</text></g>
<g className="p1639-f3"><text x="240" y="130" className="p1639-t">answer 1</text></g>
        </svg>
        <div className="p1639-stack">
        <p className="p1639-c p1639-s0">Each column stacks the letters of all words at one position. Column 0 holds a and b.</p>
        <p className="p1639-c p1639-s1">Build the first letter a: only column 0 can supply it, 1 way.</p>
        <p className="p1639-c p1639-s2">Build b after that from a later column: column 2 supplies a b, 1 way.</p>
        <p className="p1639-c p1639-s3">Total ways to build ab: 1.</p>
        </div>
        <p className="p1639-goal">Goal: count the ways to build the target left to right, taking each letter from a column in order, one word per column.</p>
      </div>
    </>
  )
}
