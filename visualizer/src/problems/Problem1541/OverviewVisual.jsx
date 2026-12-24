// Overview visual: Balance Parentheses. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1541-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1541-svg{width:100%;max-width:560px;height:auto}
.p1541-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1541-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1541-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1541-pulse 1.6s ease-in-out infinite}
.p1541-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1541-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1541-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1541-cap>span{grid-area:1/1;opacity:0}
.p1541-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1541-q0{animation:p1541-q0 12s infinite}.p1541-q1{animation:p1541-q1 12s infinite}.p1541-q2{animation:p1541-q2 12s infinite}.p1541-q3{animation:p1541-q3 12s infinite}
@keyframes p1541-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1541-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1541-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1541-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1541-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1541-wrap *{animation:none!important}.p1541-st:not(.p1541-q0){display:none}.p1541-cap{display:flex;flex-direction:column;gap:4px}.p1541-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1541-wrap">
        <svg className="p1541-svg" viewBox="0 0 520 150" role="img" aria-label="Balance Parentheses: step by step picture">
          <g className="p1541-st p1541-q0"><rect x="40" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="58" y="57">(</text><rect x="84" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="102" y="57">)</text><rect x="128" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="146" y="57">)</text><rect x="172" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="190" y="57">(</text><text x="260" y="110" className="x">open count 0 at the start</text></g><g className="p1541-st p1541-q1"><rect x="40" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="58" y="57">(</text><rect x="84" y="40" width="36" height="34" rx="5" className="p1541-box p1541-hi"/><text x="102" y="57">)</text><rect x="128" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="146" y="57">)</text><rect x="172" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="190" y="57">(</text><text x="260" y="110" className="x">a ) followed by ) forms a pair</text></g><g className="p1541-st p1541-q2"><rect x="40" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="58" y="57">(</text><rect x="84" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="102" y="57">)</text><rect x="128" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="146" y="57">)</text><rect x="172" y="40" width="36" height="34" rx="5" className="p1541-box p1541-hi"/><text x="190" y="57">(</text><text x="260" y="110" className="x">open count 1 at the end</text></g><g className="p1541-st p1541-q3"><rect x="40" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="58" y="57">(</text><rect x="84" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="102" y="57">)</text><rect x="128" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="146" y="57">)</text><rect x="172" y="40" width="36" height="34" rx="5" className="p1541-box"/><text x="190" y="57">(</text><text x="260" y="110" className="x">needs 2 more close brackets: insertions 2</text></g>
        </svg>
        <div className="p1541-cap"><span className="p1541-q0">Scan left to right. An open bracket needs two close brackets later.</span><span className="p1541-q1">Two close brackets in a row are read as one pair and cancel an open bracket.</span><span className="p1541-q2">After the scan, one open bracket is still waiting.</span><span className="p1541-q3">Goal: the fewest insertions needed, which is 2 here.</span></div>
        <div className="p1541-goal">Goal: fewest insertions so the brackets balance.</div>
      </div>
    </>
  )
}
