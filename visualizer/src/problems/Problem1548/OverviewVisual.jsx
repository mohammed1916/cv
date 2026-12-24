// Overview visual: Most Similar Path. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1548-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1548-svg{width:100%;max-width:560px;height:auto}
.p1548-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1548-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1548-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1548-pulse 1.6s ease-in-out infinite}
.p1548-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1548-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1548-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1548-cap>span{grid-area:1/1;opacity:0}
.p1548-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1548-q0{animation:p1548-q0 12s infinite}.p1548-q1{animation:p1548-q1 12s infinite}.p1548-q2{animation:p1548-q2 12s infinite}.p1548-q3{animation:p1548-q3 12s infinite}
@keyframes p1548-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1548-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1548-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1548-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1548-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1548-wrap *{animation:none!important}.p1548-st:not(.p1548-q0){display:none}.p1548-cap{display:flex;flex-direction:column;gap:4px}.p1548-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1548-wrap">
        <svg className="p1548-svg" viewBox="0 0 520 170" role="img" aria-label="Most Similar Path: step by step picture">
          <g className="p1548-st p1548-q0"><text x="260" y="22" className="x">target: P Q R</text><rect x="120" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="165" y="53">P</text><rect x="240" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="285" y="53">Q</text><rect x="360" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="405" y="53">R</text></g><g className="p1548-st p1548-q1"><rect x="120" y="40" width="90" height="26" rx="5" className="p1548-box p1548-hi"/><text x="165" y="53">P</text><rect x="240" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="285" y="53">Q</text><rect x="360" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="405" y="53">R</text><rect x="120" y="90" width="90" height="26" rx="5" className="p1548-box"/><text x="165" y="103">P</text><rect x="240" y="90" width="90" height="26" rx="5" className="p1548-box p1548-hi"/><text x="285" y="103">Q</text><rect x="360" y="90" width="90" height="26" rx="5" className="p1548-box"/><text x="405" y="103">R</text><text x="260" y="150" className="x">walk P, Q, then Q: mismatch at step 3</text></g><g className="p1548-st p1548-q2"><rect x="120" y="40" width="90" height="26" rx="5" className="p1548-box p1548-hi"/><text x="165" y="53">P</text><rect x="240" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="285" y="53">Q</text><rect x="360" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="405" y="53">R</text><rect x="120" y="90" width="90" height="26" rx="5" className="p1548-box p1548-hi"/><text x="165" y="103">P</text><rect x="240" y="90" width="90" height="26" rx="5" className="p1548-box"/><text x="285" y="103">Q</text><rect x="360" y="90" width="90" height="26" rx="5" className="p1548-box"/><text x="405" y="103">R</text><text x="260" y="150" className="x">walk P, P, R: two mismatches</text></g><g className="p1548-st p1548-q3"><rect x="120" y="40" width="90" height="26" rx="5" className="p1548-box p1548-hi"/><text x="165" y="53">P</text><rect x="240" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="285" y="53">Q</text><rect x="360" y="40" width="90" height="26" rx="5" className="p1548-box"/><text x="405" y="53">R</text><rect x="120" y="90" width="90" height="26" rx="5" className="p1548-box"/><text x="165" y="103">P</text><rect x="240" y="90" width="90" height="26" rx="5" className="p1548-box p1548-hi"/><text x="285" y="103">Q</text><rect x="360" y="90" width="90" height="26" rx="5" className="p1548-box"/><text x="405" y="103">R</text><text x="260" y="150" className="x">goal: walk with 1 mismatch</text></g>
        </svg>
        <div className="p1548-cap"><span className="p1548-q0">The target is a sequence of names. Each step of the walk is compared with the target name.</span><span className="p1548-q1">A candidate walk P, Q, Q is valid, but its last name does not match R.</span><span className="p1548-q2">Another candidate has two mismatches, so it is worse. Keep the cheapest cost for each city.</span><span className="p1548-q3">Goal: a walk through connected cities with the fewest mismatched names.</span></div>
        <div className="p1548-goal">Goal: most similar walk of the target length.</div>
      </div>
    </>
  )
}
