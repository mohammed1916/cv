// Overview visual: Minimum Cost to Cut a Stick. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1547-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1547-svg{width:100%;max-width:560px;height:auto}
.p1547-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1547-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1547-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1547-pulse 1.6s ease-in-out infinite}
.p1547-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1547-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1547-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1547-cap>span{grid-area:1/1;opacity:0}
.p1547-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1547-q0{animation:p1547-q0 12s infinite}.p1547-q1{animation:p1547-q1 12s infinite}.p1547-q2{animation:p1547-q2 12s infinite}.p1547-q3{animation:p1547-q3 12s infinite}
@keyframes p1547-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1547-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1547-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1547-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1547-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1547-wrap *{animation:none!important}.p1547-st:not(.p1547-q0){display:none}.p1547-cap{display:flex;flex-direction:column;gap:4px}.p1547-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1547-wrap">
        <svg className="p1547-svg" viewBox="0 0 520 150" role="img" aria-label="Minimum Cost to Cut a Stick: step by step picture">
          <g className="p1547-st p1547-q0"><text x="40" y="60" className="x">0</text><circle cx="40" cy="80" r="5" className="x" fill="var(--border)"/><text x="180" y="60" className="x">2</text><circle cx="180" cy="80" r="5" className="x" fill="var(--border)"/><text x="320" y="60" className="x">4</text><circle cx="320" cy="80" r="5" className="x" fill="var(--border)"/><text x="460" y="60" className="x">6</text><circle cx="460" cy="80" r="5" className="x" fill="var(--border)"/><line x1="40" y1="80" x2="460" y2="80" className="p1547-ln"/><text x="260" y="124" className="x">stick 6, cuts at 2 and 4, ends at 0 and 6</text></g><g className="p1547-st p1547-q1"><text x="40" y="60" className="x">0</text><circle cx="40" cy="80" r="5" className="x" fill="var(--border)"/><text x="180" y="60" className="x">2</text><circle cx="180" cy="80" r="5" className="p1547-hi" fill="var(--border)"/><text x="320" y="60" className="x">4</text><circle cx="320" cy="80" r="5" className="x" fill="var(--border)"/><text x="460" y="60" className="x">6</text><circle cx="460" cy="80" r="5" className="x" fill="var(--border)"/><line x1="40" y1="80" x2="460" y2="80" className="p1547-ln"/><text x="260" y="124" className="x">first cut at 2 costs the whole length 6</text></g><g className="p1547-st p1547-q2"><text x="40" y="60" className="x">0</text><circle cx="40" cy="80" r="5" className="x" fill="var(--border)"/><text x="180" y="60" className="x">2</text><circle cx="180" cy="80" r="5" className="p1547-hi" fill="var(--border)"/><text x="320" y="60" className="x">4</text><circle cx="320" cy="80" r="5" className="p1547-hi" fill="var(--border)"/><text x="460" y="60" className="x">6</text><circle cx="460" cy="80" r="5" className="x" fill="var(--border)"/><line x1="40" y1="80" x2="460" y2="80" className="p1547-ln"/><text x="260" y="124" className="x">cut at 4 inside [2,6] costs 4: total 10</text></g><g className="p1547-st p1547-q3"><text x="40" y="60" className="x">0</text><circle cx="40" cy="80" r="5" className="x" fill="var(--border)"/><text x="180" y="60" className="x">2</text><circle cx="180" cy="80" r="5" className="p1547-hi" fill="var(--border)"/><text x="320" y="60" className="x">4</text><circle cx="320" cy="80" r="5" className="p1547-hi" fill="var(--border)"/><text x="460" y="60" className="x">6</text><circle cx="460" cy="80" r="5" className="x" fill="var(--border)"/><line x1="40" y1="80" x2="460" y2="80" className="p1547-ln"/><text x="260" y="124" className="x">goal: minimum total cost 10</text></g>
        </svg>
        <div className="p1547-cap"><span className="p1547-q0">Add the two ends to the cut points: 0, 2, 4 and 6.</span><span className="p1547-q1">The first cut at 2 costs the current stick length, 6.</span><span className="p1547-q2">Now the piece from 2 to 6 is cut at 4 for a cost of 4. Total so far 10.</span><span className="p1547-q3">Goal: the cheapest order of cuts over all stretches.</span></div>
        <div className="p1547-goal">Goal: minimum total cost of the cuts.</div>
      </div>
    </>
  )
}
