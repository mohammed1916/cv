// Overview visual: Longest Awesome Substring. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1542-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1542-svg{width:100%;max-width:560px;height:auto}
.p1542-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1542-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1542-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1542-pulse 1.6s ease-in-out infinite}
.p1542-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1542-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1542-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1542-cap>span{grid-area:1/1;opacity:0}
.p1542-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1542-q0{animation:p1542-q0 12s infinite}.p1542-q1{animation:p1542-q1 12s infinite}.p1542-q2{animation:p1542-q2 12s infinite}.p1542-q3{animation:p1542-q3 12s infinite}
@keyframes p1542-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1542-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1542-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1542-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1542-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1542-wrap *{animation:none!important}.p1542-st:not(.p1542-q0){display:none}.p1542-cap{display:flex;flex-direction:column;gap:4px}.p1542-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1542-wrap">
        <svg className="p1542-svg" viewBox="0 0 520 160" role="img" aria-label="Longest Awesome Substring: step by step picture">
          <g className="p1542-st p1542-q0"><rect x="40" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="63" y="47">1</text><rect x="100" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="123" y="47">2</text><rect x="160" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="183" y="47">1</text><rect x="220" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="243" y="47">3</text><text x="260" y="110" className="x">mask 0 before any digit</text></g><g className="p1542-st p1542-q1"><rect x="40" y="30" width="46" height="34" rx="5" className="p1542-box p1542-hi"/><text x="63" y="47">1</text><rect x="100" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="123" y="47">2</text><rect x="160" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="183" y="47">1</text><rect x="220" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="243" y="47">3</text><text x="260" y="110" className="x">digit 1 flips bit 1: mask 0 becomes 2</text></g><g className="p1542-st p1542-q2"><rect x="40" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="63" y="47">1</text><rect x="100" y="30" width="46" height="34" rx="5" className="p1542-box p1542-hi"/><text x="123" y="47">2</text><rect x="160" y="30" width="46" height="34" rx="5" className="p1542-box p1542-hi"/><text x="183" y="47">1</text><rect x="220" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="243" y="47">3</text><text x="260" y="110" className="x">digit 2 flips bit 2: mask becomes 6</text></g><g className="p1542-st p1542-q3"><rect x="40" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="63" y="47">1</text><rect x="100" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="123" y="47">2</text><rect x="160" y="30" width="46" height="34" rx="5" className="p1542-box p1542-hi"/><text x="183" y="47">1</text><rect x="220" y="30" width="46" height="34" rx="5" className="p1542-box"/><text x="243" y="47">3</text><text x="260" y="110" className="x">masks 6 and 4 differ in 1 bit: substring 1 is palindromable</text></g>
        </svg>
        <div className="p1542-cap"><span className="p1542-q0">Each digit flips one bit of a parity mask, starting at 0.</span><span className="p1542-q1">Digit 1 flips bit 1, so the mask becomes 2.</span><span className="p1542-q2">Digit 2 flips bit 2 and the mask becomes 6.</span><span className="p1542-q3">Goal: the longest substring whose two end masks differ in at most one bit.</span></div>
        <div className="p1542-goal">Goal: longest substring that can be rearranged into a palindrome.</div>
      </div>
    </>
  )
}
