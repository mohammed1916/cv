// Overview visual: String Compression II. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1531-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1531-svg{width:100%;max-width:560px;height:auto}
.p1531-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1531-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1531-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1531-pulse 1.6s ease-in-out infinite}
.p1531-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1531-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1531-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1531-cap>span{grid-area:1/1;opacity:0}
.p1531-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1531-q0{animation:p1531-q0 12s infinite}.p1531-q1{animation:p1531-q1 12s infinite}.p1531-q2{animation:p1531-q2 12s infinite}.p1531-q3{animation:p1531-q3 12s infinite}
@keyframes p1531-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1531-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1531-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1531-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1531-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1531-wrap *{animation:none!important}.p1531-st:not(.p1531-q0){display:none}.p1531-cap{display:flex;flex-direction:column;gap:4px}.p1531-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1531-wrap">
        <svg className="p1531-svg" viewBox="0 0 520 150" role="img" aria-label="String Compression II: step by step picture">
          <g className="p1531-st p1531-q0"><rect x="20" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="38" y="57">a</text><rect x="64" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="82" y="57">a</text><rect x="108" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="126" y="57">a</text><rect x="152" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="170" y="57">b</text><rect x="196" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="214" y="57">b</text><rect x="240" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="258" y="57">c</text><text x="260" y="118" className="x">deletion budget k = 1</text></g><g className="p1531-st p1531-q1"><rect x="20" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="38" y="57">a</text><rect x="64" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="82" y="57">a</text><rect x="108" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="126" y="57">a</text><rect x="152" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="170" y="57">b</text><rect x="196" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="214" y="57">b</text><rect x="240" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="258" y="57">c</text><g opacity="0.3"><rect x="240" y="40" width="36" height="34" rx="5" className="p1531-box"/><text x="258" y="57">c</text></g><text x="258" y="96">deleted</text></g><g className="p1531-st p1531-q2"><rect x="20" y="40" width="36" height="34" rx="5" className="p1531-box p1531-hi"/><text x="38" y="57">a</text><rect x="64" y="40" width="36" height="34" rx="5" className="p1531-box p1531-hi"/><text x="82" y="57">a</text><rect x="108" y="40" width="36" height="34" rx="5" className="p1531-box p1531-hi"/><text x="126" y="57">a</text><rect x="152" y="40" width="36" height="34" rx="5" className="p1531-box p1531-hi"/><text x="170" y="57">b</text><rect x="196" y="40" width="36" height="34" rx="5" className="p1531-box p1531-hi"/><text x="214" y="57">b</text><text x="128" y="100">a3</text><text x="218" y="100">b2</text></g><g className="p1531-st p1531-q3"><rect x="170" y="40" width="180" height="34" rx="5" className="p1531-box p1531-hi"/><text x="260" y="57">a3b2</text><text x="260" y="100">encoded length 4</text></g>
        </svg>
        <div className="p1531-cap"><span className="p1531-q0">Walk the characters left to right. Each one is kept or deleted, within the budget k.</span><span className="p1531-q1">Delete the last c. The string shrinks, and the runs of a and b remain.</span><span className="p1531-q2">A run becomes its letter plus its count when the count is over one: aaa becomes a3, bb becomes b2.</span><span className="p1531-q3">Goal: the shortest encoded string after at most k deletions.</span></div>
        <div className="p1531-goal">Goal: shortest compressed length within the deletion budget.</div>
      </div>
    </>
  )
}
