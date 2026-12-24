// Overview visual: values are stored raw, and one global multiplier and offset turn them into the shown values. Own wording; loops and stops under reduced motion.
const CSS = `.p1622-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1622-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1622-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1622-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1622-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1622-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1622-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1622-k{opacity:0}
.p1622-k1{animation:p1622-a 8s linear infinite}
.p1622-k2{animation:p1622-b 8s linear infinite}
.p1622-k3{animation:p1622-c 8s linear infinite}
.p1622-k4{animation:p1622-d 8s linear infinite}
.p1622-caps{display:grid;min-height:40px;text-align:center}
.p1622-cap{grid-area:1/1;font-size:12px}
.p1622-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1622-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1622-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1622-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1622-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1622-k{animation:none!important;opacity:0}.p1622-k4{opacity:1}}`

const cell = (v, x, y, hi = false) => (
  <g key={`${x}-${y}-${v}`}>
    <rect x={x - 22} y={y - 16} width="44" height="32" rx="6" className={hi ? 'p1622-h' : 'p1622-n'} />
    <text x={x} y={y} className="p1622-t">{v}</text>
  </g>
)

// Shown values per step: mult and add are the global transform.
const xs = [60, 130]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1622-wrap">
        <svg className="p1622-svg" viewBox="0 0 280 170" role="img" aria-label="Stored raw values with a global multiplier and offset; the shown values change as operations run">
          <text x="10" y="30" className="p1622-d">stored</text>
          {cell(2, xs[0], 40)}
          {cell(3, xs[1], 40)}
          <text x="10" y="110" className="p1622-d">shown</text>
          <g className="p1622-k p1622-k1">
            {cell(2, xs[0], 110)}{cell(3, xs[1], 110)}
            <text x="200" y="150" className="p1622-r">mult 1, add 0</text>
          </g>
          <g className="p1622-k p1622-k2">
            {cell(3, xs[0], 110)}{cell(4, xs[1], 110)}
            <text x="200" y="150" className="p1622-r">mult 1, add 1</text>
          </g>
          <g className="p1622-k p1622-k3">
            {cell(6, xs[0], 110)}{cell(8, xs[1], 110)}
            <text x="200" y="150" className="p1622-r">mult 2, add 2</text>
          </g>
          <g className="p1622-k p1622-k4">
            {cell(6, xs[0], 110)}{cell(8, xs[1], 110, true)}
            <text x="140" y="160" className="p1622-r">getIndex(1): 3 * 2 + 2 = 8</text>
          </g>
        </svg>
        <div className="p1622-caps">
          <div className="p1622-cap p1622-k p1622-k1">Append 2 and 3: they are stored raw while the transform is still identity.</div>
          <div className="p1622-cap p1622-k p1622-k2">addAll 1 only changes the offset, so every shown value rises by 1.</div>
          <div className="p1622-cap p1622-k p1622-k3">multAll 2 changes the multiplier and the offset; the stored raw values stay put.</div>
          <div className="p1622-cap p1622-k p1622-k4">getIndex applies the transform to the raw value: index 1 is 3, shown as 8.</div>
        </div>
        <div className="p1622-goal">Goal: keep addAll and multAll at constant cost by updating one shared transform, not every element.</div>
      </div>
    </>
  )
}
