// Overview visual: Make the String Great. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1544-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1544-svg{width:100%;max-width:560px;height:auto}
.p1544-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1544-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1544-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1544-pulse 1.6s ease-in-out infinite}
.p1544-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1544-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1544-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1544-cap>span{grid-area:1/1;opacity:0}
.p1544-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1544-q0{animation:p1544-q0 12s infinite}.p1544-q1{animation:p1544-q1 12s infinite}.p1544-q2{animation:p1544-q2 12s infinite}.p1544-q3{animation:p1544-q3 12s infinite}
@keyframes p1544-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1544-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1544-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1544-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1544-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1544-wrap *{animation:none!important}.p1544-st:not(.p1544-q0){display:none}.p1544-cap{display:flex;flex-direction:column;gap:4px}.p1544-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1544-wrap">
        <svg className="p1544-svg" viewBox="0 0 520 180" role="img" aria-label="Make the String Great: step by step picture">
          <g className="p1544-st p1544-q0"><rect x="60" y="134" width="110" height="30" rx="5" className="p1544-box"/><text x="115" y="149">a</text><text x="260" y="30" className="x">read a: push</text><text x="260" y="150" className="x">stack is empty</text></g><g className="p1544-st p1544-q1"><rect x="60" y="134" width="110" height="30" rx="5" className="p1544-box"/><text x="115" y="149">a</text><rect x="60" y="98" width="110" height="30" rx="5" className="p1544-box"/><text x="115" y="113">b</text><text x="260" y="30" className="x">read b: push</text><text x="260" y="150" className="x">b cannot cancel a</text></g><g className="p1544-st p1544-q2"><rect x="60" y="134" width="110" height="30" rx="5" className="p1544-box"/><text x="115" y="149">a</text><text x="260" y="30" className="x">read B: cancels b</text><text x="260" y="150" className="x">b and B cancel and vanish</text></g><g className="p1544-st p1544-q3"><text x="260" y="30" className="x">A cancels a, c then C cancels</text><text x="260" y="150" className="x">stack empty: result is an empty string</text></g>
        </svg>
        <div className="p1544-cap"><span className="p1544-q0">Start with an empty stack. The first letter a is pushed.</span><span className="p1544-q1">The next letter b is pushed because it does not cancel a.</span><span className="p1544-q2">B is the same letter in opposite case to the top b, so both disappear.</span><span className="p1544-q3">Goal: after the last cancellation nothing is left, so the result is the empty string.</span></div>
        <div className="p1544-goal">Goal: remove each adjacent pair of same letter in different cases.</div>
      </div>
    </>
  )
}
