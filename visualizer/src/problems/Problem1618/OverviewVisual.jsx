// Overview visual: binary search over sorted font sizes; the middle size is tested for width and height. Own wording; loops and stops under reduced motion.
const CSS = `.p1618-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1618-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1618-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1618-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1618-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1618-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1618-bad{fill:color-mix(in srgb,var(--text-dim) 20%,transparent);stroke:var(--text-dim);stroke-width:1.5}
.p1618-ptr{fill:var(--primary)}
.p1618-k{opacity:0}
.p1618-k1{animation:p1618-a 8s linear infinite}
.p1618-k2{animation:p1618-b 8s linear infinite}
.p1618-k3{animation:p1618-c 8s linear infinite}
.p1618-k4{animation:p1618-d 8s linear infinite}
.p1618-caps{display:grid;min-height:40px;text-align:center}
.p1618-cap{grid-area:1/1;font-size:12px}
.p1618-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1618-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1618-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1618-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1618-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1618-k{animation:none!important;opacity:0}.p1618-k4{opacity:1}}`

const sizes = [6, 8, 10, 12, 14]
const x = i => 26 + i * 62

// Pointer triangle under a size box, with a label.
function Mark({ i, label }) {
  const y = 78
  return (
    <g>
      <polygon points={`${x(i) + 26},${y} ${x(i) + 34},${y} ${x(i) + 30},${y - 7}`} className="p1618-ptr" />
      <text x={x(i) + 30} y={y + 14} className="p1618-d">{label}</text>
    </g>
  )
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1618-wrap">
        <svg className="p1618-svg" viewBox="0 0 320 130" role="img" aria-label="Five sorted font sizes with a search range narrowing around the largest size that fits">
          {sizes.map((s, i) => (
            <g key={s}>
              <rect x={x(i)} y="20" width="56" height="40" rx="6" className="p1618-n" />
              <text x={x(i) + 28} y="40" className="p1618-t">{s}px</text>
            </g>
          ))}
          <g className="p1618-k p1618-k1">
            <rect x={x(2)} y="20" width="56" height="40" rx="6" className="p1618-h" />
            <Mark i={2} label="mid" />
            <text x="160" y="118" className="p1618-d">mid 10px fits: search larger</text>
          </g>
          <g className="p1618-k p1618-k2">
            <rect x={x(3)} y="20" width="56" height="40" rx="6" className="p1618-bad" />
            <Mark i={3} label="mid" />
            <text x="160" y="118" className="p1618-d">mid 12px too wide: search smaller</text>
          </g>
          <g className="p1618-k p1618-k3">
            <rect x={x(2)} y="20" width="56" height="40" rx="6" className="p1618-h" />
            <text x="160" y="118" className="p1618-d">the range closed, the last size that fit is 10px</text>
          </g>
          <g className="p1618-k p1618-k4">
            <rect x={x(2)} y="20" width="56" height="40" rx="6" className="p1618-h" />
            <text x="160" y="118" className="p1618-t">answer: 10</text>
          </g>
        </svg>
        <div className="p1618-caps">
          <div className="p1618-cap p1618-k p1618-k1">Test the middle size: its total glyph width and its line height both have to fit.</div>
          <div className="p1618-cap p1618-k p1618-k2">A size that is too wide rules out it and everything larger.</div>
          <div className="p1618-cap p1618-k p1618-k3">When the range empties, the last size that passed is the best one.</div>
          <div className="p1618-cap p1618-k p1618-k4">Return the largest size that fits, or -1 if even the smallest does not.</div>
        </div>
        <div className="p1618-goal">Goal: the largest font size where the sentence fits the width and height, found in a few halving steps.</div>
      </div>
    </>
  )
}
