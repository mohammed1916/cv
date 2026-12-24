// Overview visual for Problem 1638: Count Substrings That Differ in Exactly One Position. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1638-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1638-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1638-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1638-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1638-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1638-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1638-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1638-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1638-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1638-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1638-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1638-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1638-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1638-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1638-stack{display:grid;justify-items:center;width:100%}
.p1638-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1638-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1638-s0{animation-name:p1638-s0}.p1638-s1{animation-name:p1638-s1}.p1638-s2{animation-name:p1638-s2}.p1638-s3{animation-name:p1638-s3}
.p1638-f1,.p1638-f2,.p1638-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1638-f1{animation-name:p1638-f1}.p1638-f2{animation-name:p1638-f2}.p1638-f3{animation-name:p1638-f3}
@media (prefers-reduced-motion: reduce){.p1638-wrap *{animation:none!important}.p1638-c{opacity:0}.p1638-c.p1638-s0{opacity:1}.p1638-f1,.p1638-f2,.p1638-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1638-wrap">
        <svg className="p1638-svg" viewBox="0 0 300 140" role="img" aria-label="Start pairs, then grow both windows">
<g className="p1638-box"><rect x="60" y="14" width="40" height="32" rx="6" className="p1638-box"/><text x="80.0" y="30.0" className="p1638-t">a</text></g>
<g className="p1638-box"><rect x="110" y="14" width="40" height="32" rx="6" className="p1638-box"/><text x="130.0" y="30.0" className="p1638-t">a</text></g>
<text x="20" y="30" className="p1638-d" style={{textAnchor:"start"}}>s</text>
<g className="p1638-box"><rect x="60" y="70" width="40" height="32" rx="6" className="p1638-box"/><text x="80.0" y="86.0" className="p1638-t">a</text></g>
<g className="p1638-box"><rect x="110" y="70" width="40" height="32" rx="6" className="p1638-box"/><text x="130.0" y="86.0" className="p1638-t">b</text></g>
<text x="20" y="86" className="p1638-d" style={{textAnchor:"start"}}>t</text>
<g className="p1638-f1"><rect x="56" y="10" width="48" height="40" rx="8" className="p1638-hi" style={{fill:"none"}}/><rect x="106" y="66" width="48" height="40" rx="8" className="p1638-hi" style={{fill:"none"}}/></g>
<g className="p1638-f2"><rect x="56" y="10" width="98" height="40" rx="8" className="p1638-hi" style={{fill:"none"}}/><rect x="56" y="66" width="98" height="40" rx="8" className="p1638-hi" style={{fill:"none"}}/></g>
<text x="190" y="128" className="p1638-t p1638-f3">total pairs: 3</text>
        </svg>
        <div className="p1638-stack">
        <p className="p1638-c p1638-s0">Start with zero counted. Pick a start i in s and j in t.</p>
        <p className="p1638-c p1638-s1">Start at i = 0 and j = 1: a against b is one mismatch, so it counts.</p>
        <p className="p1638-c p1638-s2">Grow both windows to length 2 from the start: aa against ab has one mismatch.</p>
        <p className="p1638-c p1638-s3">Pairs with two or more mismatches stop growing. The total is 3.</p>
        </div>
        <p className="p1638-goal">Goal: count every pair of equal-length substrings, one from each string, with exactly one mismatch.</p>
      </div>
    </>
  )
}
