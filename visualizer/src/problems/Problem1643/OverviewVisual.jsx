// Overview visual for Problem 1643: Kth Smallest Instructions. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1643-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1643-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1643-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1643-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1643-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1643-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1643-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1643-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1643-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1643-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1643-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1643-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1643-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1643-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1643-stack{display:grid;justify-items:center;width:100%}
.p1643-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1643-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1643-s0{animation-name:p1643-s0}.p1643-s1{animation-name:p1643-s1}.p1643-s2{animation-name:p1643-s2}.p1643-s3{animation-name:p1643-s3}
.p1643-f1,.p1643-f2,.p1643-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1643-f1{animation-name:p1643-f1}.p1643-f2{animation-name:p1643-f2}.p1643-f3{animation-name:p1643-f3}
@media (prefers-reduced-motion: reduce){.p1643-wrap *{animation:none!important}.p1643-c{opacity:0}.p1643-c.p1643-s0{opacity:1}.p1643-f1,.p1643-f2,.p1643-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1643-wrap">
        <svg className="p1643-svg" viewBox="0 0 360 125" role="img" aria-label="Choose H or V by counting paths">
<g className="p1643-box"><rect x="40" y="20" width="56" height="44" rx="6" className="p1643-box"/><text x="68.0" y="42.0" className="p1643-t">?</text></g>
<g className="p1643-box"><rect x="110" y="20" width="56" height="44" rx="6" className="p1643-box"/><text x="138.0" y="42.0" className="p1643-t">?</text></g>
<g className="p1643-box"><rect x="180" y="20" width="56" height="44" rx="6" className="p1643-box"/><text x="208.0" y="42.0" className="p1643-t">?</text></g>
<g className="p1643-box"><rect x="250" y="20" width="56" height="44" rx="6" className="p1643-box"/><text x="278.0" y="42.0" className="p1643-t">?</text></g>
<g className="p1643-s1"><g className="p1643-hi"><rect x="40" y="20" width="56" height="44" rx="6" className="p1643-box"/><text x="68.0" y="42.0" className="p1643-t">H</text></g></g>
<g className="p1643-s2"><g className="p1643-hi"><rect x="110" y="20" width="56" height="44" rx="6" className="p1643-box"/><text x="138.0" y="42.0" className="p1643-t">V</text></g></g>
<g className="p1643-s3"><g className="p1643-hi"><rect x="180" y="20" width="56" height="44" rx="6" className="p1643-box"/><text x="208.0" y="42.0" className="p1643-t">H</text></g><g className="p1643-hi"><rect x="250" y="20" width="56" height="44" rx="6" className="p1643-box"/><text x="278.0" y="42.0" className="p1643-t">V</text></g></g>
<text x="180" y="90" className="p1643-d p1643-s1">3 paths start with H, k=2 fits: H</text>
<text x="180" y="90" className="p1643-d p1643-s2">H-branch has 1 path, k=2 is past it: V</text>
<text x="180" y="90" className="p1643-d p1643-s3">remaining: H then V</text>
<text x="180" y="112" className="p1643-t p1643-s3">answer HVHV</text>
        </svg>
        <div className="p1643-stack">
        <p className="p1643-c p1643-s0">Two H and two V moves are needed. Find the 2nd path in dictionary order.</p>
        <p className="p1643-c p1643-s1">Paths starting with H: 3. The 2nd fits among them, so the first move is H.</p>
        <p className="p1643-c p1643-s2">After H, the H-branch holds only 1 path, so k=2 is past it: the move is V.</p>
        <p className="p1643-c p1643-s3">Remaining moves are H then V. The 2nd smallest instruction is HVHV.</p>
        </div>
        <p className="p1643-goal">Goal: build the k-th path one move at a time by counting how many paths each choice leaves.</p>
      </div>
    </>
  )
}
