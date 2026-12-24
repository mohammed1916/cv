// Overview visual: Non-Overlapping Subarrays. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1546-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1546-svg{width:100%;max-width:560px;height:auto}
.p1546-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1546-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1546-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1546-pulse 1.6s ease-in-out infinite}
.p1546-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1546-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1546-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1546-cap>span{grid-area:1/1;opacity:0}
.p1546-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1546-q0{animation:p1546-q0 12s infinite}.p1546-q1{animation:p1546-q1 12s infinite}.p1546-q2{animation:p1546-q2 12s infinite}.p1546-q3{animation:p1546-q3 12s infinite}
@keyframes p1546-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1546-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1546-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1546-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1546-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1546-wrap *{animation:none!important}.p1546-st:not(.p1546-q0){display:none}.p1546-cap{display:flex;flex-direction:column;gap:4px}.p1546-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1546-wrap">
        <svg className="p1546-svg" viewBox="0 0 520 150" role="img" aria-label="Non-Overlapping Subarrays: step by step picture">
          <g className="p1546-st p1546-q0"><rect x="30" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="60" y="45">1</text><rect x="114" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="144" y="45">2</text><rect x="198" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="228" y="45">1</text><rect x="282" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="312" y="45">2</text><rect x="366" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="396" y="45">1</text><text x="60" y="86" className="x">p1</text><text x="144" y="86" className="x">p3</text><text x="228" y="86" className="x">p4</text><text x="312" y="86" className="x">p6</text><text x="396" y="86" className="x">p7</text><text x="260" y="140" className="x">target 3: remember prefix 0</text></g><g className="p1546-st p1546-q1"><rect x="30" y="30" width="60" height="30" rx="5" className="p1546-box p1546-hi"/><text x="60" y="45">1</text><rect x="114" y="30" width="60" height="30" rx="5" className="p1546-box p1546-hi"/><text x="144" y="45">2</text><rect x="198" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="228" y="45">1</text><rect x="282" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="312" y="45">2</text><rect x="366" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="396" y="45">1</text><text x="60" y="86" className="x">p1</text><text x="144" y="86" className="x">p3</text><text x="228" y="86" className="x">p4</text><text x="312" y="86" className="x">p6</text><text x="396" y="86" className="x">p7</text><text x="260" y="140" className="x">prefix 3 minus 3 = 0 is remembered: cut 1</text></g><g className="p1546-st p1546-q2"><rect x="30" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="60" y="45">1</text><rect x="114" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="144" y="45">2</text><rect x="198" y="30" width="60" height="30" rx="5" className="p1546-box p1546-hi"/><text x="228" y="45">1</text><rect x="282" y="30" width="60" height="30" rx="5" className="p1546-box p1546-hi"/><text x="312" y="45">2</text><rect x="366" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="396" y="45">1</text><text x="60" y="86" className="x">p1</text><text x="144" y="86" className="x">p3</text><text x="228" y="86" className="x">p4</text><text x="312" y="86" className="x">p6</text><text x="396" y="86" className="x">p7</text><text x="260" y="140" className="x">after the cut, prefix 6 minus 3 = 3 matches: cut 2</text></g><g className="p1546-st p1546-q3"><rect x="30" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="60" y="45">1</text><rect x="114" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="144" y="45">2</text><rect x="198" y="30" width="60" height="30" rx="5" className="p1546-box p1546-hi"/><text x="228" y="45">1</text><rect x="282" y="30" width="60" height="30" rx="5" className="p1546-box p1546-hi"/><text x="312" y="45">2</text><rect x="366" y="30" width="60" height="30" rx="5" className="p1546-box"/><text x="396" y="45">1</text><text x="60" y="86" className="x">p1</text><text x="144" y="86" className="x">p3</text><text x="228" y="86" className="x">p4</text><text x="312" y="86" className="x">p6</text><text x="396" y="86" className="x">p7</text><text x="260" y="140" className="x">goal: 2 non-overlapping subarrays</text></g>
        </svg>
        <div className="p1546-cap"><span className="p1546-q0">Target 3. Before any number, the prefix sum 0 is the only remembered prefix.</span><span className="p1546-q1">The subarray up to index 1 sums to 3, so it is a cut and later subarrays must start after it.</span><span className="p1546-q2">Prefix 6 minus the target is 3, which was remembered after the cut. That makes a second cut.</span><span className="p1546-q3">Goal: the maximum count of non-overlapping subarrays whose sums equal the target.</span></div>
        <div className="p1546-goal">Goal: maximum number of non-overlapping subarrays with the target sum.</div>
      </div>
    </>
  )
}
