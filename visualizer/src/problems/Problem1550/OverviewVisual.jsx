// Overview visual: Three Consecutive Odds. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1550-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1550-svg{width:100%;max-width:560px;height:auto}
.p1550-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1550-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1550-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1550-pulse 1.6s ease-in-out infinite}
.p1550-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1550-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1550-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1550-cap>span{grid-area:1/1;opacity:0}
.p1550-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1550-q0{animation:p1550-q0 12s infinite}.p1550-q1{animation:p1550-q1 12s infinite}.p1550-q2{animation:p1550-q2 12s infinite}.p1550-q3{animation:p1550-q3 12s infinite}
@keyframes p1550-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1550-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1550-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1550-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1550-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1550-wrap *{animation:none!important}.p1550-st:not(.p1550-q0){display:none}.p1550-cap{display:flex;flex-direction:column;gap:4px}.p1550-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1550-wrap">
        <svg className="p1550-svg" viewBox="0 0 520 130" role="img" aria-label="Three Consecutive Odds: step by step picture">
          <g className="p1550-st p1550-q0"><rect x="30" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="60" y="47">2</text><rect x="120" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="150" y="47">1</text><rect x="210" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="240" y="47">5</text><rect x="300" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="330" y="47">7</text><rect x="390" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="420" y="47">8</text><text x="260" y="100" className="x">start: 2 is even, run 0</text></g><g className="p1550-st p1550-q1"><rect x="30" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="60" y="47">2</text><rect x="120" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="150" y="47">1</text><rect x="210" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="240" y="47">5</text><rect x="300" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="330" y="47">7</text><rect x="390" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="420" y="47">8</text><text x="260" y="100" className="x">odd values 1 and 5: run 2</text></g><g className="p1550-st p1550-q2"><rect x="30" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="60" y="47">2</text><rect x="120" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="150" y="47">1</text><rect x="210" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="240" y="47">5</text><rect x="300" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="330" y="47">7</text><rect x="390" y="30" width="60" height="34" rx="5" className="p1550-box"/><text x="420" y="47">8</text><text x="260" y="100" className="x">odd 7 makes the run 3: found</text></g><g className="p1550-st p1550-q3"><rect x="30" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="60" y="47">2</text><rect x="120" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="150" y="47">1</text><rect x="210" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="240" y="47">5</text><rect x="300" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="330" y="47">7</text><rect x="390" y="30" width="60" height="34" rx="5" className="p1550-box p1550-hi"/><text x="420" y="47">8</text><text x="260" y="100" className="x">goal: true, since three odd values appear in a row</text></g>
        </svg>
        <div className="p1550-cap"><span className="p1550-q0">Read values left to right. Start with an empty run.</span><span className="p1550-q1">Odd values extend the run: 1 gives 1 and 5 gives 2.</span><span className="p1550-q2">Odd 7 makes three in a row, so the answer is found.</span><span className="p1550-q3">Goal: decide whether three odd values appear in a row.</span></div>
        <div className="p1550-goal">Goal: detect three consecutive odd values.</div>
      </div>
    </>
  )
}
