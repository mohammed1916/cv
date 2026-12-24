// Overview visual: Array Game Winner. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1535-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1535-svg{width:100%;max-width:560px;height:auto}
.p1535-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1535-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1535-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1535-pulse 1.6s ease-in-out infinite}
.p1535-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1535-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1535-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1535-cap>span{grid-area:1/1;opacity:0}
.p1535-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1535-q0{animation:p1535-q0 12s infinite}.p1535-q1{animation:p1535-q1 12s infinite}.p1535-q2{animation:p1535-q2 12s infinite}.p1535-q3{animation:p1535-q3 12s infinite}
@keyframes p1535-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1535-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1535-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1535-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1535-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1535-wrap *{animation:none!important}.p1535-st:not(.p1535-q0){display:none}.p1535-cap{display:flex;flex-direction:column;gap:4px}.p1535-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1535-wrap">
        <svg className="p1535-svg" viewBox="0 0 520 150" role="img" aria-label="Array Game Winner: step by step picture">
          <g className="p1535-st p1535-q0"><rect x="30" y="30" width="110" height="54" rx="5" className="p1535-box p1535-hi"/><text x="85" y="57">champion 3</text><text x="85" y="102" className="x">wins 0</text><rect x="190" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="218" y="57">1</text><rect x="266" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="294" y="57">5</text><rect x="342" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="370" y="57">2</text><text x="260" y="124" className="x">queue (front to back)</text></g><g className="p1535-st p1535-q1"><rect x="30" y="30" width="110" height="54" rx="5" className="p1535-box p1535-hi"/><text x="85" y="57">champion 3</text><text x="85" y="102" className="x">wins 1</text><rect x="190" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="218" y="57">5</text><rect x="266" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="294" y="57">2</text><rect x="342" y="40" width="56" height="34" rx="5" className="p1535-box p1535-hi"/><text x="370" y="57">1</text><text x="260" y="124" className="x">3 beats 1; 1 goes to the back</text></g><g className="p1535-st p1535-q2"><rect x="30" y="30" width="110" height="54" rx="5" className="p1535-box p1535-hi"/><text x="85" y="57">champion 5</text><text x="85" y="102" className="x">wins 1</text><rect x="190" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="218" y="57">2</text><rect x="266" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="294" y="57">1</text><rect x="342" y="40" width="56" height="34" rx="5" className="p1535-box p1535-hi"/><text x="370" y="57">3</text><text x="260" y="124" className="x">5 beats 3; 3 goes to the back</text></g><g className="p1535-st p1535-q3"><rect x="30" y="30" width="110" height="54" rx="5" className="p1535-box p1535-hi"/><text x="85" y="57">champion 5</text><text x="85" y="102" className="x">wins 2</text><rect x="190" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="218" y="57">1</text><rect x="266" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="294" y="57">3</text><rect x="342" y="40" width="56" height="34" rx="5" className="p1535-box"/><text x="370" y="57">2</text><text x="260" y="124" className="x">5 has k = 2 wins in a row</text></g>
        </svg>
        <div className="p1535-cap"><span className="p1535-q0">The champion is the front value. The next value in the queue challenges it: 3 against 1.</span><span className="p1535-q1">3 wins, so the loser 1 goes to the back of the queue and 3 has one win.</span><span className="p1535-q2">Next duel: 3 against 5. Now 5 wins, and 3 goes to the back of the queue.</span><span className="p1535-q3">5 beats 2 for its second win in a row, which equals k, so 5 is the winner.</span></div>
        <div className="p1535-goal">Goal: the first value to win k duels in a row (k = 2 here).</div>
      </div>
    </>
  )
}
