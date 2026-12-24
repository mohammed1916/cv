// Overview visual: Fix Product Name Format. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1543-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1543-svg{width:100%;max-width:560px;height:auto}
.p1543-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1543-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1543-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1543-pulse 1.6s ease-in-out infinite}
.p1543-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1543-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1543-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1543-cap>span{grid-area:1/1;opacity:0}
.p1543-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1543-q0{animation:p1543-q0 12s infinite}.p1543-q1{animation:p1543-q1 12s infinite}.p1543-q2{animation:p1543-q2 12s infinite}.p1543-q3{animation:p1543-q3 12s infinite}
@keyframes p1543-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1543-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1543-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1543-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1543-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1543-wrap *{animation:none!important}.p1543-st:not(.p1543-q0){display:none}.p1543-cap{display:flex;flex-direction:column;gap:4px}.p1543-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1543-wrap">
        <svg className="p1543-svg" viewBox="0 0 520 170" role="img" aria-label="Fix Product Name Format: step by step picture">
          <g className="p1543-st p1543-q0"><rect x="40" y="30" width="220" height="30" rx="5" className="p1543-box"/><text x="150" y="45">_Pen_|2024-01</text><rect x="40" y="68" width="220" height="30" rx="5" className="p1543-box"/><text x="150" y="83">pen|2024-01</text><rect x="40" y="106" width="220" height="30" rx="5" className="p1543-box"/><text x="150" y="121">PEN_|2024-02</text><text x="260" y="150" className="x">raw names with spaces and mixed case</text></g><g className="p1543-st p1543-q1"><rect x="40" y="30" width="220" height="30" rx="5" className="p1543-box"/><text x="150" y="45">_Pen_|2024-01</text><rect x="40" y="68" width="220" height="30" rx="5" className="p1543-box"/><text x="150" y="83">pen|2024-01</text><rect x="40" y="106" width="220" height="30" rx="5" className="p1543-box"/><text x="150" y="121">PEN_|2024-02</text><rect x="300" y="30" width="180" height="30" rx="5" className="p1543-box p1543-hi"/><text x="390" y="45">trim</text><rect x="300" y="68" width="180" height="30" rx="5" className="p1543-box p1543-hi"/><text x="390" y="83">lowercase</text></g><g className="p1543-st p1543-q2"><rect x="300" y="30" width="180" height="30" rx="5" className="p1543-box"/><text x="390" y="45">pen|2024-01</text><rect x="300" y="68" width="180" height="30" rx="5" className="p1543-box"/><text x="390" y="83">pen|2024-01</text><rect x="300" y="106" width="180" height="30" rx="5" className="p1543-box"/><text x="390" y="121">pen|2024-02</text><text x="390" y="150" className="x">normalised</text></g><g className="p1543-st p1543-q3"><rect x="300" y="30" width="180" height="30" rx="5" className="p1543-box p1543-hi"/><text x="390" y="45">pen 2024-01 count 2</text><rect x="300" y="68" width="180" height="30" rx="5" className="p1543-box"/><text x="390" y="83">pen 2024-02 count 1</text><text x="390" y="150" className="x">group by name and month</text></g>
        </svg>
        <div className="p1543-cap"><span className="p1543-q0">Raw names carry stray spaces and mixed case. Start with the sample rows.</span><span className="p1543-q1">Trim each name and lowercase it, so equal products look the same.</span><span className="p1543-q2">The normalised rows now match exactly, so they belong to the same groups.</span><span className="p1543-q3">Goal: count the sales of each product for each month.</span></div>
        <div className="p1543-goal">Goal: one row per product and month with its count.</div>
      </div>
    </>
  )
}
