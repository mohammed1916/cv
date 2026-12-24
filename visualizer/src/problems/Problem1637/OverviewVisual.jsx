// Overview visual for Problem 1637: Widest Vertical Area Between Two Points. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1637-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1637-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1637-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1637-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1637-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1637-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1637-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1637-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1637-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1637-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1637-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1637-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1637-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1637-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1637-stack{display:grid;justify-items:center;width:100%}
.p1637-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1637-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1637-s0{animation-name:p1637-s0}.p1637-s1{animation-name:p1637-s1}.p1637-s2{animation-name:p1637-s2}.p1637-s3{animation-name:p1637-s3}
.p1637-f1,.p1637-f2,.p1637-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1637-f1{animation-name:p1637-f1}.p1637-f2{animation-name:p1637-f2}.p1637-f3{animation-name:p1637-f3}
@media (prefers-reduced-motion: reduce){.p1637-wrap *{animation:none!important}.p1637-c{opacity:0}.p1637-c.p1637-s0{opacity:1}.p1637-f1,.p1637-f2,.p1637-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1637-wrap">
        <svg className="p1637-svg" viewBox="0 0 380 160" role="img" aria-label="Sorted x values and the widest empty strip">
<line x1="20" y1="120" x2="360" y2="120" className="p1637-line"/>
<circle cx="309" cy="60" r="5" className="p1637-hi"/>
<circle cx="92" cy="77" r="5" className="p1637-hi"/>
<circle cx="216" cy="94" r="5" className="p1637-hi"/>
<circle cx="154" cy="71" r="5" className="p1637-hi"/>
<text x="92" y="140" className="p1637-d p1637-f1">2</text>
<text x="154" y="140" className="p1637-d p1637-f1">4</text>
<text x="216" y="140" className="p1637-d p1637-f1">6</text>
<text x="309" y="140" className="p1637-d p1637-f1">9</text>
<g className="p1637-f2"><rect x="92" y="100" width="62" height="20" className="p1637-hi" style={{opacity:0.5}}/><text x="123.0" y="110" className="p1637-t">2</text><rect x="154" y="100" width="62" height="20" className="p1637-hi" style={{opacity:0.5}}/><text x="185.0" y="110" className="p1637-t">2</text><rect x="216" y="100" width="93" height="20" className="p1637-hi" style={{opacity:0.5}}/><text x="262.5" y="110" className="p1637-t">3</text></g>
<g className="p1637-f3"><rect x="216" y="60" width="93" height="36" className="p1637-hi"/><text x="262.5" y="78" className="p1637-t">widest 3</text></g>
        </svg>
        <div className="p1637-stack">
        <p className="p1637-c p1637-s0">Ignore the y values: only the x positions matter.</p>
        <p className="p1637-c p1637-s1">Sort the x values: 2, 4, 6, 9.</p>
        <p className="p1637-c p1637-s2">Gaps between neighbours are 2, 2 and 3. A gap has no point inside it.</p>
        <p className="p1637-c p1637-s3">The widest gap is 3, from x = 6 to x = 9: that is the answer.</p>
        </div>
        <p className="p1637-goal">Goal: find the widest strip between two x positions that contains no points.</p>
      </div>
    </>
  )
}
