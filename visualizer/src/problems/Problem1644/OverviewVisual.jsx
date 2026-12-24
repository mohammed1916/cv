// Overview visual for Problem 1644: Lowest Common Ancestor of a Binary Tree II. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1644-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1644-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1644-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1644-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1644-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1644-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1644-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1644-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1644-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1644-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1644-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1644-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1644-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1644-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1644-stack{display:grid;justify-items:center;width:100%}
.p1644-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1644-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1644-s0{animation-name:p1644-s0}.p1644-s1{animation-name:p1644-s1}.p1644-s2{animation-name:p1644-s2}.p1644-s3{animation-name:p1644-s3}
.p1644-f1,.p1644-f2,.p1644-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1644-f1{animation-name:p1644-f1}.p1644-f2{animation-name:p1644-f2}.p1644-f3{animation-name:p1644-f3}
@media (prefers-reduced-motion: reduce){.p1644-wrap *{animation:none!important}.p1644-c{opacity:0}.p1644-c.p1644-s0{opacity:1}.p1644-f1,.p1644-f2,.p1644-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1644-wrap">
        <svg className="p1644-svg" viewBox="0 0 360 200" role="img" aria-label="One post-order walk finds both targets">
<line x1="180" y1="22" x2="100" y2="70" className="p1644-line"/>
<line x1="180" y1="22" x2="260" y2="70" className="p1644-line"/>
<line x1="100" y1="70" x2="60" y2="120" className="p1644-line"/>
<line x1="100" y1="70" x2="140" y2="120" className="p1644-line"/>
<line x1="140" y1="120" x2="110" y2="170" className="p1644-line"/>
<line x1="140" y1="120" x2="170" y2="170" className="p1644-line"/>
<line x1="260" y1="70" x2="220" y2="120" className="p1644-line"/>
<line x1="260" y1="70" x2="300" y2="120" className="p1644-line"/>
<circle cx="180" cy="22" r="16" className="p1644-box"/><text x="180" y="22" className="p1644-t">3</text>
<circle cx="100" cy="70" r="16" className="p1644-box"/><text x="100" y="70" className="p1644-t">5</text>
<circle cx="260" cy="70" r="16" className="p1644-box"/><text x="260" y="70" className="p1644-t">1</text>
<circle cx="60" cy="120" r="16" className="p1644-box"/><text x="60" y="120" className="p1644-t">6</text>
<circle cx="140" cy="120" r="16" className="p1644-box"/><text x="140" y="120" className="p1644-t">2</text>
<circle cx="220" cy="120" r="16" className="p1644-box"/><text x="220" y="120" className="p1644-t">0</text>
<circle cx="300" cy="120" r="16" className="p1644-box"/><text x="300" y="120" className="p1644-t">8</text>
<circle cx="110" cy="170" r="16" className="p1644-box"/><text x="110" y="170" className="p1644-t">7</text>
<circle cx="170" cy="170" r="16" className="p1644-box"/><text x="170" y="170" className="p1644-t">4</text>
<g className="p1644-f1"><circle cx="60" cy="120" r="16" className="p1644-hi"/><circle cx="170" cy="170" r="16" className="p1644-hi"/></g>
<g className="p1644-f2"><circle cx="140" cy="120" r="16" className="p1644-hi"/></g>
<g className="p1644-f3"><circle cx="100" cy="70" r="18" className="p1644-hi" style={{strokeWidth:3}}/></g>
        </svg>
        <div className="p1644-stack">
        <p className="p1644-c p1644-s0">One walk, children before parents, looking for p = 6 and q = 4.</p>
        <p className="p1644-c p1644-s1">Leaf 6 is p and leaf 4 is q: both report found to their parents.</p>
        <p className="p1644-c p1644-s2">Node 2 has q below and no p: it passes q upward.</p>
        <p className="p1644-c p1644-s3">Node 5 has p from 6 and q from 2, so 5 is the lowest common ancestor.</p>
        </div>
        <p className="p1644-goal">Goal: find the lowest node that has both targets below it, or report that one of them is missing.</p>
      </div>
    </>
  )
}
