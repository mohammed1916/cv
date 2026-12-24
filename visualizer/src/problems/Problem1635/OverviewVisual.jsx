// Overview visual for Problem 1635: Drivers and Rides Per Month. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1635-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1635-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1635-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1635-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1635-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1635-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1635-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1635-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1635-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1635-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1635-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1635-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1635-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1635-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1635-stack{display:grid;justify-items:center;width:100%}
.p1635-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1635-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1635-s0{animation-name:p1635-s0}.p1635-s1{animation-name:p1635-s1}.p1635-s2{animation-name:p1635-s2}.p1635-s3{animation-name:p1635-s3}
.p1635-f1,.p1635-f2,.p1635-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1635-f1{animation-name:p1635-f1}.p1635-f2{animation-name:p1635-f2}.p1635-f3{animation-name:p1635-f3}
@media (prefers-reduced-motion: reduce){.p1635-wrap *{animation:none!important}.p1635-c{opacity:0}.p1635-c.p1635-s0{opacity:1}.p1635-f1,.p1635-f2,.p1635-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1635-wrap">
        <svg className="p1635-svg" viewBox="0 0 360 140" role="img" aria-label="Month list joined with counts, zeros kept">
<text x="23" y="16" className="p1635-d">Jan</text>
<text x="52" y="16" className="p1635-d">Feb</text>
<text x="81" y="16" className="p1635-d">Mar</text>
<text x="110" y="16" className="p1635-d">Apr</text>
<text x="139" y="16" className="p1635-d">May</text>
<text x="168" y="16" className="p1635-d">Jun</text>
<text x="197" y="16" className="p1635-d">Jul</text>
<text x="226" y="16" className="p1635-d">Aug</text>
<text x="255" y="16" className="p1635-d">Sep</text>
<text x="284" y="16" className="p1635-d">Oct</text>
<text x="313" y="16" className="p1635-d">Nov</text>
<text x="342" y="16" className="p1635-d">Dec</text>
<g className="p1635-box"><rect x="10" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="23.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="39" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="52.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="68" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="81.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="97" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="110.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="126" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="139.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="155" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="168.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="184" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="197.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="213" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="226.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="242" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="255.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="271" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="284.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="300" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="313.0" y="37.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="329" y="24" width="26" height="26" rx="6" className="p1635-box"/><text x="342.0" y="37.0" className="p1635-t"></text></g>
<text x="23" y="37" className="p1635-d p1635-f1">2</text>
<text x="52" y="37" className="p1635-d p1635-f1">3</text>
<text x="81" y="37" className="p1635-d p1635-f1">3</text>
<text x="110" y="37" className="p1635-d p1635-f1">3</text>
<text x="139" y="37" className="p1635-d p1635-f1">3</text>
<text x="168" y="37" className="p1635-d p1635-f1">3</text>
<text x="197" y="37" className="p1635-d p1635-f1">3</text>
<text x="226" y="37" className="p1635-d p1635-f1">3</text>
<text x="255" y="37" className="p1635-d p1635-f1">3</text>
<text x="284" y="37" className="p1635-d p1635-f1">3</text>
<text x="313" y="37" className="p1635-d p1635-f1">3</text>
<text x="342" y="37" className="p1635-d p1635-f1">3</text>
<g className="p1635-box"><rect x="10" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="23.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="39" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="52.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="68" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="81.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="97" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="110.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="126" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="139.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="155" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="168.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="184" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="197.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="213" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="226.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="242" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="255.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="271" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="284.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="300" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="313.0" y="75.0" className="p1635-t"></text></g>
<g className="p1635-box"><rect x="329" y="62" width="26" height="26" rx="6" className="p1635-box"/><text x="342.0" y="75.0" className="p1635-t"></text></g>
<text x="23" y="75" className="p1635-d p1635-f2">1</text>
<text x="52" y="75" className="p1635-d p1635-f2">0</text>
<text x="81" y="75" className="p1635-d p1635-f2">2</text>
<text x="110" y="75" className="p1635-d p1635-f2">0</text>
<text x="139" y="75" className="p1635-d p1635-f2">0</text>
<text x="168" y="75" className="p1635-d p1635-f2">0</text>
<text x="197" y="75" className="p1635-d p1635-f2">0</text>
<text x="226" y="75" className="p1635-d p1635-f2">0</text>
<text x="255" y="75" className="p1635-d p1635-f2">0</text>
<text x="284" y="75" className="p1635-d p1635-f2">0</text>
<text x="313" y="75" className="p1635-d p1635-f2">0</text>
<text x="342" y="75" className="p1635-d p1635-f2">0</text>
<text x="10" y="40" className="p1635-d" style={{textAnchor:"start"}}>drivers</text>
<text x="10" y="78" className="p1635-d" style={{textAnchor:"start"}}>rides</text>
<rect x="10" y="104" width="340" height="22" rx="11" className="p1635-hi p1635-f3"/>
<text x="180" y="115" className="p1635-t p1635-f3">every month kept, zeros included</text>
        </svg>
        <div className="p1635-stack">
        <p className="p1635-c p1635-s0">Start from a list of all twelve months, so a month with no rides still appears.</p>
        <p className="p1635-c p1635-s1">Count drivers who joined by each month end: Jan 2, Feb onward 3.</p>
        <p className="p1635-c p1635-s2">Count accepted rides requested in each month: Jan 1, Mar 2, the rest 0.</p>
        <p className="p1635-c p1635-s3">Match each month to its counts. Missing matches become 0 in the result.</p>
        </div>
        <p className="p1635-goal">Goal: one row per month, with the driver and ride counts for that month, zeros included.</p>
      </div>
    </>
  )
}
