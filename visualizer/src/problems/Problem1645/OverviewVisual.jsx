// Overview visual for Problem 1645: Hopper Company Driver Utilization. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1645-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1645-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1645-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1645-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1645-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1645-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1645-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1645-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1645-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1645-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1645-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1645-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1645-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1645-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1645-stack{display:grid;justify-items:center;width:100%}
.p1645-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1645-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1645-s0{animation-name:p1645-s0}.p1645-s1{animation-name:p1645-s1}.p1645-s2{animation-name:p1645-s2}.p1645-s3{animation-name:p1645-s3}
.p1645-f1,.p1645-f2,.p1645-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1645-f1{animation-name:p1645-f1}.p1645-f2{animation-name:p1645-f2}.p1645-f3{animation-name:p1645-f3}
@media (prefers-reduced-motion: reduce){.p1645-wrap *{animation:none!important}.p1645-c{opacity:0}.p1645-c.p1645-s0{opacity:1}.p1645-f1,.p1645-f2,.p1645-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1645-wrap">
        <svg className="p1645-svg" viewBox="0 0 360 160" role="img" aria-label="Available drivers, working drivers, percent">
<text x="10" y="40" className="p1645-d" style={{textAnchor:"start"}}>Jan</text>
<rect x="50" y="26" width="120" height="14" rx="6" className="p1645-hi p1645-f1"/>
<rect x="50" y="46" width="40" height="14" rx="6" className="p1645-hi p1645-f2"/>
<text x="190" y="40" className="p1645-t p1645-f3">1 of 3 = 33.33</text>
<text x="10" y="110" className="p1645-d" style={{textAnchor:"start"}}>Feb</text>
<rect x="50" y="96" width="160" height="14" rx="6" className="p1645-hi p1645-f1"/>
<rect x="50" y="116" width="0" height="14" rx="6" className="p1645-hi p1645-f2"/>
<text x="230" y="110" className="p1645-t p1645-f3">0 of 4 = 0.00</text>
<text x="50" y="150" className="p1645-d" style={{textAnchor:"start"}}>top bar: available drivers; bottom bar: working drivers</text>
        </svg>
        <div className="p1645-stack">
        <p className="p1645-c p1645-s0">Load the drivers and rides, then build one row for each month.</p>
        <p className="p1645-c p1645-s1">Available drivers joined by month end: Jan 3, Feb 4.</p>
        <p className="p1645-c p1645-s2">Working drivers had an accepted ride that month: Jan 1, Feb 0.</p>
        <p className="p1645-c p1645-s3">Percent = working divided by available: Jan 33.33, Feb 0.00.</p>
        </div>
        <p className="p1645-goal">Goal: for each month, report the share of available drivers who actually worked, with 0 when none were available.</p>
      </div>
    </>
  )
}
