// Overview visual for Problem 1648: Sell Diminishing-Valued Colored Balls. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1648-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1648-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1648-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1648-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1648-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1648-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1648-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1648-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1648-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1648-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1648-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1648-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1648-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1648-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1648-stack{display:grid;justify-items:center;width:100%}
.p1648-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1648-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1648-s0{animation-name:p1648-s0}.p1648-s1{animation-name:p1648-s1}.p1648-s2{animation-name:p1648-s2}.p1648-s3{animation-name:p1648-s3}
.p1648-f1,.p1648-f2,.p1648-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1648-f1{animation-name:p1648-f1}.p1648-f2{animation-name:p1648-f2}.p1648-f3{animation-name:p1648-f3}
@media (prefers-reduced-motion: reduce){.p1648-wrap *{animation:none!important}.p1648-c{opacity:0}.p1648-c.p1648-s0{opacity:1}.p1648-f1,.p1648-f2,.p1648-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1648-wrap">
        <svg className="p1648-svg" viewBox="0 0 360 150" role="img" aria-label="Always sell from the tallest colour">
<text x="90" y="20" className="p1648-d">colour A</text><text x="210" y="20" className="p1648-d">colour B</text>
<rect x="70" y="108" width="40" height="32" rx="4" className="p1648-box"/>
<rect x="190" y="50" width="40" height="90" rx="4" className="p1648-hi p1648-s0"/>
<rect x="190" y="68" width="40" height="72" rx="4" className="p1648-hi p1648-s1"/>
<rect x="190" y="86" width="40" height="54" rx="4" className="p1648-hi p1648-s2"/>
<rect x="190" y="104" width="40" height="36" rx="4" className="p1648-hi p1648-s3"/>
<text x="90" y="100" className="p1648-d">2 left</text>
<g className="p1648-f1"><text x="300" y="60" className="p1648-t">earned 5</text></g>
<g className="p1648-f2"><text x="300" y="80" className="p1648-t">earned 4+3</text></g>
<g className="p1648-f3"><text x="300" y="100" className="p1648-t">+2 = total 14</text></g>
        </svg>
        <div className="p1648-stack">
        <p className="p1648-c p1648-s0">Two colours hold 2 and 5 balls. Each sale takes one from the colour with the most left.</p>
        <p className="p1648-c p1648-s1">Sale 1 takes from the 5-ball colour and earns 5. It now holds 4.</p>
        <p className="p1648-c p1648-s2">Sales 2 and 3 earn 4 and 3: the running total is 12.</p>
        <p className="p1648-c p1648-s3">Sale 4: both colours hold 2 and earn 2. Total 14.</p>
        </div>
        <p className="p1648-goal">Goal: maximise the total value of the sold balls, always selling the colour with the most remaining.</p>
      </div>
    </>
  )
}
