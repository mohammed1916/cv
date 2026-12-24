// Overview visual: Most Recent Three Orders. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1532-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1532-svg{width:100%;max-width:560px;height:auto}
.p1532-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1532-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1532-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1532-pulse 1.6s ease-in-out infinite}
.p1532-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1532-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1532-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1532-cap>span{grid-area:1/1;opacity:0}
.p1532-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1532-q0{animation:p1532-q0 12s infinite}.p1532-q1{animation:p1532-q1 12s infinite}.p1532-q2{animation:p1532-q2 12s infinite}.p1532-q3{animation:p1532-q3 12s infinite}
@keyframes p1532-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1532-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1532-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1532-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1532-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1532-wrap *{animation:none!important}.p1532-st:not(.p1532-q0){display:none}.p1532-cap{display:flex;flex-direction:column;gap:4px}.p1532-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1532-wrap">
        <svg className="p1532-svg" viewBox="0 0 560 200" role="img" aria-label="Most Recent Three Orders: step by step picture">
          <g className="p1532-st p1532-q0"><rect x="30" y="40" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="54">Alice 07-01 #1</text><rect x="30" y="76" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="90">Alice 07-10 #2</text><rect x="30" y="112" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="126">Alice 07-03 #3</text><rect x="30" y="148" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="162">Alice 07-20 #4</text><text x="280" y="180">input order for one customer</text></g><g className="p1532-st p1532-q1"><rect x="30" y="40" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="54">Alice 07-01 #1</text><rect x="30" y="76" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="90">Alice 07-10 #2</text><rect x="30" y="112" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="126">Alice 07-03 #3</text><rect x="30" y="148" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="162">Alice 07-20 #4</text><rect x="320" y="40" width="200" height="28" rx="5" className="p1532-box"/><text x="420" y="54">Alice 07-20</text><rect x="320" y="76" width="200" height="28" rx="5" className="p1532-box"/><text x="420" y="90">Alice 07-10</text><rect x="320" y="112" width="200" height="28" rx="5" className="p1532-box"/><text x="420" y="126">Alice 07-03</text><rect x="320" y="148" width="200" height="28" rx="5" className="p1532-box"/><text x="420" y="162">Alice 07-01</text><text x="420" y="20" className="x">newest first</text></g><g className="p1532-st p1532-q2"><rect x="30" y="40" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="54">Alice 07-01 #1</text><rect x="30" y="76" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="90">Alice 07-10 #2</text><rect x="30" y="112" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="126">Alice 07-03 #3</text><rect x="30" y="148" width="200" height="28" rx="5" className="p1532-box"/><text x="130" y="162">Alice 07-20 #4</text><rect x="320" y="40" width="200" height="28" rx="5" className="p1532-box p1532-hi"/><text x="420" y="54">Alice 07-20</text><rect x="320" y="76" width="200" height="28" rx="5" className="p1532-box p1532-hi"/><text x="420" y="90">Alice 07-10</text><rect x="320" y="112" width="200" height="28" rx="5" className="p1532-box p1532-hi"/><text x="420" y="126">Alice 07-03</text><g opacity="0.3"><rect x="320" y="148" width="200" height="28" rx="5" className="p1532-box"/><text x="420" y="162">Alice 07-01</text></g><text x="440" y="188" className="x">removed</text></g><g className="p1532-st p1532-q3"><rect x="320" y="40" width="200" height="28" rx="5" className="p1532-box p1532-hi"/><text x="420" y="54">Alice 07-20</text><rect x="320" y="76" width="200" height="28" rx="5" className="p1532-box p1532-hi"/><text x="420" y="90">Alice 07-10</text><rect x="320" y="112" width="200" height="28" rx="5" className="p1532-box p1532-hi"/><text x="420" y="126">Alice 07-03</text><rect x="320" y="148" width="200" height="28" rx="5" className="p1532-box"/><text x="420" y="162">Alice 07-01</text><text x="420" y="20" className="x">kept: 3 rows</text></g>
        </svg>
        <div className="p1532-cap"><span className="p1532-q0">Start with the orders of one customer. Alice has four orders here.</span><span className="p1532-q1">Sort her orders newest first. 07-20 is now at the top.</span><span className="p1532-q2">Keep the first three. The oldest order, 07-01, falls outside the top three.</span><span className="p1532-q3">Goal: keep exactly three newest rows per customer, then sort the output by name and date.</span></div>
        <div className="p1532-goal">Goal: each customer keeps its three newest orders.</div>
      </div>
    </>
  )
}
