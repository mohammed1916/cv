// Overview visual: Find the Large Integer. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1533-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1533-svg{width:100%;max-width:560px;height:auto}
.p1533-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1533-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1533-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1533-pulse 1.6s ease-in-out infinite}
.p1533-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1533-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1533-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1533-cap>span{grid-area:1/1;opacity:0}
.p1533-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1533-q0{animation:p1533-q0 12s infinite}.p1533-q1{animation:p1533-q1 12s infinite}.p1533-q2{animation:p1533-q2 12s infinite}.p1533-q3{animation:p1533-q3 12s infinite}
@keyframes p1533-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1533-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1533-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1533-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1533-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1533-wrap *{animation:none!important}.p1533-st:not(.p1533-q0){display:none}.p1533-cap{display:flex;flex-direction:column;gap:4px}.p1533-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1533-wrap">
        <svg className="p1533-svg" viewBox="0 0 500 190" role="img" aria-label="Find the Large Integer: step by step picture">
          <g className="p1533-st p1533-q0"><rect x="50" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="85" y="178" className="x">0</text><text x="85" y="135">?</text><rect x="160" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="195" y="178" className="x">1</text><text x="195" y="135">?</text><rect x="270" y="70" width="70" height="90" rx="4" className="p1533-box"/><text x="305" y="178" className="x">2</text><text x="305" y="115">?</text><rect x="380" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="415" y="178" className="x">3</text><text x="415" y="135">?</text><text x="250" y="20">hidden values</text></g><g className="p1533-st p1533-q1"><rect x="36" y="20" width="200" height="140" rx="8" fill="none" stroke="var(--text-dim)" stroke-dasharray="4 4"/><rect x="264" y="20" width="200" height="140" rx="8" fill="none" stroke="var(--text-dim)" stroke-dasharray="4 4"/><rect x="50" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="85" y="178" className="x">0</text><text x="85" y="135">?</text><rect x="160" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="195" y="178" className="x">1</text><text x="195" y="135">?</text><rect x="270" y="70" width="70" height="90" rx="4" className="p1533-box"/><text x="305" y="178" className="x">2</text><text x="305" y="115">?</text><rect x="380" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="415" y="178" className="x">3</text><text x="415" y="135">?</text><text x="136" y="14">sum A</text><text x="364" y="14">sum B</text></g><g className="p1533-st p1533-q2"><rect x="36" y="20" width="200" height="140" rx="8" fill="none" stroke="var(--text-dim)" stroke-dasharray="4 4"/><rect x="264" y="20" width="200" height="140" rx="8" fill="none" stroke="var(--text-dim)" stroke-dasharray="4 4"/><g opacity="0.3"><rect x="50" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="85" y="178" className="x">0</text><text x="85" y="135">?</text></g><g opacity="0.3"><rect x="160" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="195" y="178" className="x">1</text><text x="195" y="135">?</text></g><rect x="270" y="70" width="70" height="90" rx="4" className="p1533-box p1533-hi"/><text x="305" y="178" className="x">2</text><text x="305" y="115">?</text><rect x="380" y="110" width="70" height="50" rx="4" className="p1533-box p1533-hi"/><text x="415" y="178" className="x">3</text><text x="415" y="135">?</text><text x="364" y="14">B is larger</text></g><g className="p1533-st p1533-q3"><g opacity="0.3"><rect x="50" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="85" y="178" className="x">0</text></g><g opacity="0.3"><rect x="160" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="195" y="178" className="x">1</text></g><rect x="270" y="70" width="70" height="90" rx="4" className="p1533-box p1533-hi"/><text x="305" y="178" className="x">2</text><rect x="380" y="110" width="70" height="50" rx="4" className="p1533-box"/><text x="415" y="178" className="x">3</text><text x="250" y="20">answer: index 2</text></g>
        </svg>
        <div className="p1533-cap"><span className="p1533-q0">One value is larger than the rest. The window starts as all four positions.</span><span className="p1533-q1">Split the window into two equal halves and compare their sums with one query.</span><span className="p1533-q2">The right half has the larger sum, so the large value lives there. Drop the left half.</span><span className="p1533-q3">Goal: keep halving until one index is left. That index is the answer.</span></div>
        <div className="p1533-goal">Goal: find the one large value using comparisons only.</div>
      </div>
    </>
  )
}
