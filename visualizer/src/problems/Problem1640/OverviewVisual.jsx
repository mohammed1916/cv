// Overview visual for Problem 1640: Check Array Formation Through Concatenation. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1640-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1640-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1640-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1640-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1640-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1640-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1640-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1640-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1640-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1640-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1640-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1640-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1640-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1640-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1640-stack{display:grid;justify-items:center;width:100%}
.p1640-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1640-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1640-s0{animation-name:p1640-s0}.p1640-s1{animation-name:p1640-s1}.p1640-s2{animation-name:p1640-s2}.p1640-s3{animation-name:p1640-s3}
.p1640-f1,.p1640-f2,.p1640-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1640-f1{animation-name:p1640-f1}.p1640-f2{animation-name:p1640-f2}.p1640-f3{animation-name:p1640-f3}
@media (prefers-reduced-motion: reduce){.p1640-wrap *{animation:none!important}.p1640-c{opacity:0}.p1640-c.p1640-s0{opacity:1}.p1640-f1,.p1640-f2,.p1640-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1640-wrap">
        <svg className="p1640-svg" viewBox="0 0 380 140" role="img" aria-label="Pointer matches pieces by first value">
<g className="p1640-box"><rect x="20" y="10" width="52" height="32" rx="6" className="p1640-box"/><text x="46.0" y="26.0" className="p1640-t">8</text></g>
<g className="p1640-box"><rect x="84" y="10" width="52" height="32" rx="6" className="p1640-box"/><text x="110.0" y="26.0" className="p1640-t">40</text></g>
<g className="p1640-box"><rect x="148" y="10" width="52" height="32" rx="6" className="p1640-box"/><text x="174.0" y="26.0" className="p1640-t">1</text></g>
<g className="p1640-box"><rect x="212" y="10" width="52" height="32" rx="6" className="p1640-box"/><text x="238.0" y="26.0" className="p1640-t">22</text></g>
<g className="p1640-box"><rect x="276" y="10" width="52" height="32" rx="6" className="p1640-box"/><text x="302.0" y="26.0" className="p1640-t">5</text></g>
<text x="46" y="58" className="p1640-d p1640-s0">ptr</text>
<text x="46" y="58" className="p1640-d p1640-s1" style={{opacity:1}}>ptr</text>
<text x="174" y="58" className="p1640-d p1640-s2">ptr</text>
<text x="302" y="58" className="p1640-d p1640-s3">ptr</text>
<g className="p1640-f1"><g className="p1640-hi"><rect x="20" y="90" width="120" height="30" rx="6" className="p1640-box"/><text x="80.0" y="105.0" className="p1640-t">piece [8, 40]</text></g></g>
<g className="p1640-f2"><g className="p1640-hi"><rect x="160" y="90" width="120" height="30" rx="6" className="p1640-box"/><text x="220.0" y="105.0" className="p1640-t">piece [1, 22]</text></g></g>
<g className="p1640-f3"><g className="p1640-hi"><rect x="300" y="90" width="60" height="30" rx="6" className="p1640-box"/><text x="330.0" y="105.0" className="p1640-t">[5]</text></g></g>
        </svg>
        <div className="p1640-stack">
        <p className="p1640-c p1640-s0">Index the pieces by their first value. The pointer starts at arr[0] = 8.</p>
        <p className="p1640-c p1640-s1">8 starts piece [8, 40], which matches, so the pointer jumps 2 places.</p>
        <p className="p1640-c p1640-s2">The pointer is at 1: piece [1, 22] matches, so it jumps 2 again.</p>
        <p className="p1640-c p1640-s3">5 starts piece [5], which matches. Everything is covered: true.</p>
        </div>
        <p className="p1640-goal">Goal: check that the pieces, in some order, rebuild arr exactly, with no reordering inside a piece.</p>
      </div>
    </>
  )
}
