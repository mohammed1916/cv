// Overview visual: Convert String in K Moves. Own wording; a looping four-step picture that stops on a static frame under reduced motion.
const CSS = `.p1540-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1540-svg{width:100%;max-width:560px;height:auto}
.p1540-wrap text{fill:var(--text);font:600 12px monospace;text-anchor:middle;dominant-baseline:middle}
.p1540-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1540-hi{fill:color-mix(in srgb,var(--primary) 22%,transparent)!important;stroke:var(--primary)!important;animation:p1540-pulse 1.6s ease-in-out infinite}
.p1540-ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}
.p1540-ln2{stroke:var(--primary);stroke-width:2;fill:none}
.p1540-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px;min-height:2.6em}
.p1540-cap>span{grid-area:1/1;opacity:0}
.p1540-goal{color:var(--primary);font-size:12px;font-weight:600;text-align:center}
.p1540-q0{animation:p1540-q0 12s infinite}.p1540-q1{animation:p1540-q1 12s infinite}.p1540-q2{animation:p1540-q2 12s infinite}.p1540-q3{animation:p1540-q3 12s infinite}
@keyframes p1540-q0{0%,24.9%{opacity:1}25%,100%{opacity:0}}
@keyframes p1540-q1{0%,24.9%{opacity:0}25%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes p1540-q2{0%,49.9%{opacity:0}50%,74.9%{opacity:1}75%,100%{opacity:0}}
@keyframes p1540-q3{0%,74.9%{opacity:0}75%,100%{opacity:1}}
@keyframes p1540-pulse{0%,100%{stroke-width:2}50%{stroke-width:3.5}}
@media (prefers-reduced-motion: reduce){.p1540-wrap *{animation:none!important}.p1540-st:not(.p1540-q0){display:none}.p1540-cap{display:flex;flex-direction:column;gap:4px}.p1540-cap>span{opacity:1;grid-area:auto}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1540-wrap">
        <svg className="p1540-svg" viewBox="0 0 520 150" role="img" aria-label="Convert String in K Moves: step by step picture">
          <g className="p1540-st p1540-q0"><rect x="60" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="90" y="57">a</text><text x="156" y="57" className="x">-&gt;</text><rect x="176" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="206" y="57">b</text><rect x="240" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="270" y="57">b</text><text x="336" y="57" className="x">-&gt;</text><rect x="356" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="386" y="57">d</text><text x="260" y="118">s on the top row, t on the bottom</text></g><g className="p1540-st p1540-q1"><rect x="60" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="90" y="57">a</text><text x="156" y="57" className="x">-&gt;</text><rect x="176" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="206" y="57">b</text><rect x="240" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="270" y="57">b</text><text x="336" y="57" className="x">-&gt;</text><rect x="356" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="386" y="57">d</text><text x="120" y="26" className="x">+1</text><text x="300" y="26" className="x">+2</text><text x="260" y="118">shift amounts: 1 and 2</text></g><g className="p1540-st p1540-q2"><rect x="60" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="90" y="57">a</text><text x="156" y="57" className="x">-&gt;</text><rect x="176" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="206" y="57">b</text><rect x="240" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="270" y="57">b</text><text x="336" y="57" className="x">-&gt;</text><rect x="356" y="40" width="60" height="34" rx="5" className="p1540-box p1540-hi"/><text x="386" y="57">d</text><text x="260" y="118" className="x">shift 1 used once: cost 1 &lt;= k = 2; shift 2 once: cost 2 &lt;= 2</text></g><g className="p1540-st p1540-q3"><rect x="60" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="90" y="57">a</text><text x="156" y="57" className="x">-&gt;</text><rect x="176" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="206" y="57">b</text><rect x="240" y="40" width="60" height="34" rx="5" className="p1540-box"/><text x="270" y="57">b</text><text x="336" y="57" className="x">-&gt;</text><rect x="356" y="40" width="60" height="34" rx="5" className="p1540-box p1540-hi"/><text x="386" y="57">d</text><text x="260" y="118" className="x">all groups fit: answer is yes</text></g>
        </svg>
        <div className="p1540-cap"><span className="p1540-q0">Pair each letter of s with the letter it must become in t.</span><span className="p1540-q1">Each pair needs a shift: a to b is 1 step, b to d is 2 steps.</span><span className="p1540-q2">Group letters by shift amount. A group whose first letter costs its shift and later letters each add 26.</span><span className="p1540-q3">Goal: every group fits within k moves, so the answer is yes.</span></div>
        <div className="p1540-goal">Goal: can every letter be shifted within k moves in total.</div>
      </div>
    </>
  )
}
