// Overview visual for Problem 1647: Minimum Deletions to Make Character Frequencies Unique. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1647-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1647-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1647-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1647-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1647-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1647-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1647-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1647-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1647-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1647-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1647-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1647-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1647-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1647-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1647-stack{display:grid;justify-items:center;width:100%}
.p1647-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1647-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1647-s0{animation-name:p1647-s0}.p1647-s1{animation-name:p1647-s1}.p1647-s2{animation-name:p1647-s2}.p1647-s3{animation-name:p1647-s3}
.p1647-f1,.p1647-f2,.p1647-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1647-f1{animation-name:p1647-f1}.p1647-f2{animation-name:p1647-f2}.p1647-f3{animation-name:p1647-f3}
@media (prefers-reduced-motion: reduce){.p1647-wrap *{animation:none!important}.p1647-c{opacity:0}.p1647-c.p1647-s0{opacity:1}.p1647-f1,.p1647-f2,.p1647-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1647-wrap">
        <svg className="p1647-svg" viewBox="0 0 340 150" role="img" aria-label="Lower colliding counts one step at a time">
<rect x="60" y="66" width="50" height="54" rx="4" className="p1647-box"/>
<rect x="150" y="66" width="50" height="54" rx="4" className="p1647-box"/>
<rect x="240" y="84" width="50" height="36" rx="4" className="p1647-box"/>
<text x="85" y="136" className="p1647-d">a</text>
<text x="175" y="136" className="p1647-d">b</text>
<text x="265" y="136" className="p1647-d">c</text>
<g className="p1647-f1"><rect x="150" y="84" width="50" height="36" rx="4" className="p1647-hi"/><text x="175" y="20" className="p1647-t">b: 3 to 2</text></g>
<g className="p1647-f2"><rect x="240" y="102" width="50" height="18" rx="4" className="p1647-hi"/><text x="265" y="50" className="p1647-t">c: 2 to 1</text></g>
<g className="p1647-f3"><text x="180" y="92" className="p1647-t">deletions: 2</text></g>
        </svg>
        <div className="p1647-stack">
        <p className="p1647-c p1647-s0">Count letters: a 3, b 3, c 2. Sort the counts from high to low.</p>
        <p className="p1647-c p1647-s1">Keep a at 3. The b count collides, so it drops to 2: one deletion.</p>
        <p className="p1647-c p1647-s2">c's 2 collides with the kept 2, so it drops to 1: a second deletion.</p>
        <p className="p1647-c p1647-s3">Total deletions: 2, and every remaining count is unique.</p>
        </div>
        <p className="p1647-goal">Goal: remove the fewest characters so that no two letters share a frequency.</p>
      </div>
    </>
  )
}
