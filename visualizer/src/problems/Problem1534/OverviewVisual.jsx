// Overview visual: Count Good Triplets. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1534-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1534-svg{width:100%;max-width:560px;height:auto}
.p1534-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1534-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1534-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1534-pulse 1.6s ease-in-out infinite}
.p1534-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1534-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1534-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1534-cap>span{grid-area:1/1;opacity:0}
.p1534-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1534-q0{animation:p1534-q0 12s infinite}.p1534-q1{animation:p1534-q1 12s infinite}.p1534-q2{animation:p1534-q2 12s infinite}.p1534-q3{animation:p1534-q3 12s infinite}
@keyframes p1534-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1534-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1534-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1534-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1534-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1534-wrap *{animation:none!important}.p1534-st:not(.p1534-q0){display:none}.p1534-cap{display:flex;flex-direction:column;gap:4px}.p1534-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1534-wrap">
        <svg className="p1534-svg" viewBox="0 0 520 170" role="img" aria-label="Count Good Triplets: step by step picture">
          <g className="p1534-st p1534-q0"><rect x="30" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="62" y="80">3</text><rect x="128" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="160" y="80">9</text><rect x="226" y="60" width="64" height="40" rx="5" className="p1534-box p1534-hi"/><text x="258" y="80">4</text><rect x="324" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="356" y="80">7</text><rect x="422" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="454" y="80">5</text><text x="62" y="118" className="x">0</text><text x="160" y="118" className="x">1</text><text x="258" y="118" className="x">2</text><text x="356" y="118" className="x">3</text><text x="454" y="118" className="x">4</text><text x="260" y="150">middle j = index 2</text></g><g className="p1534-st p1534-q1"><rect x="30" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="62" y="80">3</text><rect x="128" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="160" y="80">9</text><rect x="226" y="60" width="64" height="40" rx="5" className="p1534-box p1534-hi"/><text x="258" y="80">4</text><rect x="324" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="356" y="80">7</text><rect x="422" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="454" y="80">5</text><text x="62" y="118" className="x">0</text><text x="160" y="118" className="x">1</text><text x="258" y="118" className="x">2</text><text x="356" y="118" className="x">3</text><text x="454" y="118" className="x">4</text><path d="M 62 56 Q 160 10 258 56" className="p1534-ln2"/><path d="M 258 56 Q 356 10 454 56" className="p1534-ln2"/></g><g className="p1534-st p1534-q2"><rect x="30" y="60" width="64" height="40" rx="5" className="p1534-box p1534-hi"/><text x="62" y="80">3</text><rect x="128" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="160" y="80">9</text><rect x="226" y="60" width="64" height="40" rx="5" className="p1534-box p1534-hi"/><text x="258" y="80">4</text><rect x="324" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="356" y="80">7</text><rect x="422" y="60" width="64" height="40" rx="5" className="p1534-box p1534-hi"/><text x="454" y="80">5</text><text x="62" y="118" className="x">0</text><text x="160" y="118" className="x">1</text><text x="258" y="118" className="x">2</text><text x="356" y="118" className="x">3</text><text x="454" y="118" className="x">4</text><text x="260" y="150">all three gaps pass: count 1</text></g><g className="p1534-st p1534-q3"><rect x="30" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="62" y="80">3</text><rect x="128" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="160" y="80">9</text><rect x="226" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="258" y="80">4</text><rect x="324" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="356" y="80">7</text><rect x="422" y="60" width="64" height="40" rx="5" className="p1534-box"/><text x="454" y="80">5</text><text x="62" y="118" className="x">0</text><text x="160" y="118" className="x">1</text><text x="258" y="118" className="x">2</text><text x="356" y="118" className="x">3</text><text x="454" y="118" className="x">4</text><text x="260" y="150">every triple with i, j, k in order is scanned</text></g>
        </svg>
        <div className="p1534-cap"><span className="p1534-q0">Fix a middle index j. Candidates i on its left and k on its right are checked against it.</span><span className="p1534-q1">Link i to j and j to k. Each pair gap is compared with its own limit.</span><span className="p1534-q2">Here all three gaps pass the three limits, so this triple counts as one.</span><span className="p1534-q3">Goal: count every index triple i &lt; j &lt; k whose gaps pass all three limits.</span></div>
        <div className="p1534-goal">Goal: count the triples that pass every limit.</div>
      </div>
    </>
  )
}
