// Overview visual: Kth Bit in Binary String. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1545-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1545-svg{width:100%;max-width:560px;height:auto}
.p1545-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1545-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1545-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1545-pulse 1.6s ease-in-out infinite}
.p1545-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1545-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1545-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1545-cap>span{grid-area:1/1;opacity:0}
.p1545-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1545-q0{animation:p1545-q0 12s infinite}.p1545-q1{animation:p1545-q1 12s infinite}.p1545-q2{animation:p1545-q2 12s infinite}.p1545-q3{animation:p1545-q3 12s infinite}
@keyframes p1545-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1545-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1545-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1545-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1545-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1545-wrap *{animation:none!important}.p1545-st:not(.p1545-q0){display:none}.p1545-cap{display:flex;flex-direction:column;gap:4px}.p1545-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1545-wrap">
        <svg className="p1545-svg" viewBox="0 0 520 160" role="img" aria-label="Kth Bit in Binary String: step by step picture">
          <g className="p1545-st p1545-q0"><rect x="40" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="60" y="57">0</text><rect x="88" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="108" y="57">1</text><rect x="136" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="156" y="57">1</text><rect x="184" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="204" y="57">1</text><rect x="232" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="252" y="57">0</text><rect x="280" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="300" y="57">0</text><rect x="328" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="348" y="57">1</text><text x="260" y="118" className="x">S3 has 7 bits; position 5 is the target</text></g><g className="p1545-st p1545-q1"><rect x="40" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="60" y="57">0</text><rect x="88" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="108" y="57">1</text><rect x="136" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="156" y="57">1</text><rect x="184" y="40" width="40" height="34" rx="5" className="p1545-box p1545-hi"/><text x="204" y="57">1</text><rect x="232" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="252" y="57">0</text><rect x="280" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="300" y="57">0</text><rect x="328" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="348" y="57">1</text><text x="260" y="118">middle position 4: right of it, so mirror and invert</text></g><g className="p1545-st p1545-q2"><rect x="40" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="60" y="57">0</text><rect x="88" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="108" y="57">1</text><rect x="136" y="40" width="40" height="34" rx="5" className="p1545-box p1545-hi"/><text x="156" y="57">1</text><text x="260" y="118" className="x">mirror 5 in S3 is 3 in S2: the bit there is 1</text></g><g className="p1545-st p1545-q3"><rect x="40" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="60" y="57">0</text><rect x="88" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="108" y="57">1</text><rect x="136" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="156" y="57">1</text><rect x="184" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="204" y="57">1</text><rect x="232" y="40" width="40" height="34" rx="5" className="p1545-box p1545-hi"/><text x="252" y="57">0</text><rect x="280" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="300" y="57">0</text><rect x="328" y="40" width="40" height="34" rx="5" className="p1545-box"/><text x="348" y="57">1</text><text x="260" y="118" className="x">invert 1 to get 0: answer 0</text></g>
        </svg>
        <div className="p1545-cap"><span className="p1545-q0">The string S3 is built from S2. Position 5 lies in the right half.</span><span className="p1545-q1">The middle is position 4. The right half mirrors the left half and flips each bit.</span><span className="p1545-q2">Mirror position 5 to position 3 in S2. The bit there is 1.</span><span className="p1545-q3">Goal: flip that bit, giving 0 for n equal to 3 and k equal to 5.</span></div>
        <div className="p1545-goal">Goal: the k-th bit of the n-th string.</div>
      </div>
    </>
  )
}
