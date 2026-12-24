// Overview visual: Guess the Majority. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1538-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1538-svg{width:100%;max-width:560px;height:auto}
.p1538-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1538-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1538-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1538-pulse 1.6s ease-in-out infinite}
.p1538-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1538-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1538-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1538-cap>span{grid-area:1/1;opacity:0}
.p1538-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1538-q0{animation:p1538-q0 12s infinite}.p1538-q1{animation:p1538-q1 12s infinite}.p1538-q2{animation:p1538-q2 12s infinite}.p1538-q3{animation:p1538-q3 12s infinite}
@keyframes p1538-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1538-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1538-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1538-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1538-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1538-wrap *{animation:none!important}.p1538-st:not(.p1538-q0){display:none}.p1538-cap{display:flex;flex-direction:column;gap:4px}.p1538-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1538-wrap">
        <svg className="p1538-svg" viewBox="0 0 500 150" role="img" aria-label="Guess the Majority: step by step picture">
          <g className="p1538-st p1538-q0"><rect x="40" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="72" y="70">?</text><text x="72" y="108" className="x">0</text><rect x="124" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="156" y="70">?</text><text x="156" y="108" className="x">1</text><rect x="208" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="240" y="70">?</text><text x="240" y="108" className="x">2</text><rect x="292" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="324" y="70">?</text><text x="324" y="108" className="x">3</text><rect x="376" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="408" y="70">?</text><text x="408" y="108" className="x">4</text><text x="250" y="140" className="x">each probe reveals only whether bits agree</text></g><g className="p1538-st p1538-q1"><rect x="40" y="50" width="64" height="40" rx="5" className="p1538-box p1538-hi"/><text x="72" y="70">?</text><text x="72" y="108" className="x">0</text><rect x="124" y="50" width="64" height="40" rx="5" className="p1538-box p1538-hi"/><text x="156" y="70">?</text><text x="156" y="108" className="x">1</text><rect x="208" y="50" width="64" height="40" rx="5" className="p1538-box p1538-hi"/><text x="240" y="70">?</text><text x="240" y="108" className="x">2</text><rect x="292" y="50" width="64" height="40" rx="5" className="p1538-box p1538-hi"/><text x="324" y="70">?</text><text x="324" y="108" className="x">3</text><rect x="376" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="408" y="70">?</text><text x="408" y="108" className="x">4</text><text x="250" y="140">reference: indices 0 to 3</text></g><g className="p1538-st p1538-q2"><rect x="40" y="50" width="64" height="40" rx="5" className="p1538-box p1538-hi"/><text x="72" y="70">?</text><text x="72" y="108" className="x">0</text><rect x="124" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="156" y="70">?</text><text x="156" y="108" className="x">1</text><rect x="208" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="240" y="70">?</text><text x="240" y="108" className="x">2</text><rect x="292" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="324" y="70">?</text><text x="324" y="108" className="x">3</text><rect x="376" y="50" width="64" height="40" rx="5" className="p1538-box p1538-hi"/><text x="408" y="70">?</text><text x="408" y="108" className="x">4</text><text x="250" y="140">4 agrees with 0, 1 disagrees with 0</text></g><g className="p1538-st p1538-q3"><rect x="40" y="50" width="64" height="40" rx="5" className="p1538-box p1538-hi"/><text x="72" y="70">?</text><text x="72" y="108" className="x">0</text><rect x="124" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="156" y="70">?</text><text x="156" y="108" className="x">1</text><rect x="208" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="240" y="70">?</text><text x="240" y="108" className="x">2</text><rect x="292" y="50" width="64" height="40" rx="5" className="p1538-box"/><text x="324" y="70">?</text><text x="324" y="108" className="x">3</text><rect x="376" y="50" width="64" height="40" rx="5" className="p1538-box p1538-hi"/><text x="408" y="70">?</text><text x="408" y="108" className="x">4</text><text x="250" y="140" className="x">larger class wins; a tie returns -1</text></g>
        </svg>
        <div className="p1538-cap"><span className="p1538-q0">The bits are hidden. Each query reveals only whether the probed bits agree.</span><span className="p1538-q1">Query the first four indices to learn their agreement as a reference.</span><span className="p1538-q2">Each later index is compared with bit 0 using one probe. Equal joins its class, unequal joins the other.</span><span className="p1538-q3">Goal: report an index from the larger agreement class, or -1 when the classes tie.</span></div>
        <div className="p1538-goal">Goal: find a majority index with few queries.</div>
      </div>
    </>
  )
}
