// Overview visual: Most Recent Order Per Product. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1549-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1549-svg{width:100%;max-width:560px;height:auto}
.p1549-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1549-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1549-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1549-pulse 1.6s ease-in-out infinite}
.p1549-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1549-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1549-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1549-cap>span{grid-area:1/1;opacity:0}
.p1549-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1549-q0{animation:p1549-q0 12s infinite}.p1549-q1{animation:p1549-q1 12s infinite}.p1549-q2{animation:p1549-q2 12s infinite}.p1549-q3{animation:p1549-q3 12s infinite}
@keyframes p1549-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1549-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1549-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1549-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1549-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1549-wrap *{animation:none!important}.p1549-st:not(.p1549-q0){display:none}.p1549-cap{display:flex;flex-direction:column;gap:4px}.p1549-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1549-wrap">
        <svg className="p1549-svg" viewBox="0 0 520 170" role="img" aria-label="Most Recent Order Per Product: step by step picture">
          <g className="p1549-st p1549-q0"><rect x="40" y="30" width="320" height="28" rx="5" className="p1549-box"/><text x="200" y="44">P1 2024-01-05 id 7</text><rect x="40" y="66" width="320" height="28" rx="5" className="p1549-box"/><text x="200" y="80">P1 2024-02-01 id 3</text><rect x="40" y="102" width="320" height="28" rx="5" className="p1549-box"/><text x="200" y="116">P1 2024-02-01 id 9</text><text x="260" y="150" className="x">all orders for product P1</text></g><g className="p1549-st p1549-q1"><rect x="40" y="30" width="320" height="28" rx="5" className="p1549-box"/><text x="200" y="44">P1 2024-02-01 id 9</text><rect x="40" y="66" width="320" height="28" rx="5" className="p1549-box"/><text x="200" y="80">P1 2024-02-01 id 3</text><rect x="40" y="102" width="320" height="28" rx="5" className="p1549-box"/><text x="200" y="116">P1 2024-01-05 id 7</text><text x="260" y="150" className="x">sort by date, then larger id first</text></g><g className="p1549-st p1549-q2"><rect x="40" y="30" width="320" height="28" rx="5" className="p1549-box p1549-hi"/><text x="200" y="44">P1 2024-02-01 id 9</text><rect x="40" y="66" width="320" height="28" rx="5" className="p1549-box"/><text x="200" y="80">P1 2024-02-01 id 3</text><rect x="40" y="102" width="320" height="28" rx="5" className="p1549-box"/><text x="200" y="116">P1 2024-01-05 id 7</text><text x="260" y="150" className="x">same date: id 9 beats id 3</text></g><g className="p1549-st p1549-q3"><rect x="40" y="30" width="320" height="28" rx="5" className="p1549-box p1549-hi"/><text x="200" y="44">P1 2024-02-01 id 9</text><text x="260" y="150" className="x">goal: keep rank 1 for each product</text></g>
        </svg>
        <div className="p1549-cap"><span className="p1549-q0">All three orders of product P1 are listed. Two share the latest date.</span><span className="p1549-q1">Rank the orders by date, then by id, larger first.</span><span className="p1549-q2">Among the tied orders on 2024-02-01, id 9 is larger, so it ranks first.</span><span className="p1549-q3">Goal: keep only the top-ranked order for each product.</span></div>
        <div className="p1549-goal">Goal: the most recent order for each product.</div>
      </div>
    </>
  )
}
