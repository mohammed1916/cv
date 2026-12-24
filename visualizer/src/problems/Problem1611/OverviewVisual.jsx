// Overview visual: shift n right and XOR each shifted copy into a result, bit by bit. Own wording; loops and stops under reduced motion.
const CSS = `.p1611-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1611-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1611-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1611-d{fill:var(--text-dim);font-size:11px;text-anchor:end}
.p1611-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1611-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:1.5}
.p1611-k{opacity:0}
.p1611-k1{animation:p1611-a 8s linear infinite}
.p1611-k2{animation:p1611-b 8s linear infinite}
.p1611-k3{animation:p1611-c 8s linear infinite}
.p1611-k4{animation:p1611-d 8s linear infinite}
.p1611-caps{display:grid;min-height:40px;text-align:center}
.p1611-cap{grid-area:1/1;font-size:12px}
.p1611-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1611-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1611-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1611-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1611-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1611-k{animation:none!important;opacity:0}.p1611-k4{opacity:1}}`

// One row of three bit cells, most significant bit first.
function BitRow({ y, bits, hi = [], label }) {
  return (
    <g>
      <text x="92" y={y + 13} className="p1611-d">{label}</text>
      {bits.map((b, i) => (
        <g key={i}>
          <rect x={104 + i * 40} y={y} width="32" height="26" rx="4" className={hi.includes(i) ? 'p1611-h' : 'p1611-n'} />
          <text x={120 + i * 40} y={y + 13} className="p1611-t">{b}</text>
        </g>
      ))}
    </g>
  )
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1611-wrap">
        <svg className="p1611-svg" viewBox="0 0 240 150" role="img" aria-label="Bit rows for the value shifted right each step and the running XOR result">
          <g className="p1611-k p1611-k1">
            <BitRow y={20} label="value" bits={['1', '1', '0']} />
            <BitRow y={80} label="result" bits={['1', '1', '0']} hi={[0, 1]} />
          </g>
          <g className="p1611-k p1611-k2">
            <BitRow y={20} label="value >> 1" bits={['0', '1', '1']} hi={[1, 2]} />
            <BitRow y={80} label="result ^= " bits={['1', '0', '1']} hi={[0, 2]} />
          </g>
          <g className="p1611-k p1611-k3">
            <BitRow y={20} label="value >> 1" bits={['0', '0', '1']} hi={[2]} />
            <BitRow y={80} label="result ^= " bits={['1', '0', '0']} hi={[0]} />
          </g>
          <g className="p1611-k p1611-k4">
            <BitRow y={20} label="value" bits={['0', '0', '0']} />
            <BitRow y={80} label="result" bits={['1', '0', '0']} hi={[0]} />
            <text x="120" y="132" className="p1611-t">100 = 4</text>
          </g>
        </svg>
        <div className="p1611-caps">
          <div className="p1611-cap p1611-k p1611-k1">Start with n = 6 (110) and XOR it into the result.</div>
          <div className="p1611-cap p1611-k p1611-k2">Shift right to 011 and XOR again: the result becomes 101.</div>
          <div className="p1611-cap p1611-k p1611-k3">Shift right to 001 and XOR again: the result becomes 100.</div>
          <div className="p1611-cap p1611-k p1611-k4">The value has reached 0, so the stored result 100 is the answer.</div>
        </div>
        <div className="p1611-goal">Goal: the fewest operations to reduce n to 0 equals the XOR of n with all its right shifts.</div>
      </div>
    </>
  )
}
