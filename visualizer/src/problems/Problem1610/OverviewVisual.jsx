// Overview visual: a viewing wedge sweeps around the viewer and counts the points inside it. Own wording; loops and stops under reduced motion.
const CSS = `.p1610-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1610-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1610-t{fill:var(--text);font-size:11px;font-family:monospace;text-anchor:middle}
.p1610-d{fill:var(--text-dim);font-size:10px;text-anchor:middle}
.p1610-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1610-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:1.5}
.p1610-e{stroke:var(--border);stroke-width:1.2;stroke-dasharray:3 3;fill:none}
.p1610-w{fill:color-mix(in srgb,var(--primary) 14%,transparent);stroke:var(--primary);stroke-width:1.5}
.p1610-ring{fill:none;stroke:var(--primary);stroke-width:2}
.p1610-k{opacity:0}
.p1610-k1{animation:p1610-a 8s linear infinite}
.p1610-k2{animation:p1610-b 8s linear infinite}
.p1610-k3{animation:p1610-c 8s linear infinite}
.p1610-k4{animation:p1610-d 8s linear infinite}
.p1610-caps{display:grid;min-height:40px;text-align:center}
.p1610-cap{grid-area:1/1;font-size:12px}
.p1610-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1610-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1610-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1610-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1610-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1610-k{animation:none!important;opacity:0}.p1610-k4{opacity:1}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1610-wrap">
        <svg className="p1610-svg" viewBox="0 0 320 180" role="img" aria-label="A viewer with points around it. A wedge as wide as the view angle sweeps around the viewer and holds three points.">
          <circle cx="60" cy="130" r="5" className="p1610-n" />
          <text x="60" y="148" className="p1610-d">viewer</text>
          <g className="p1610-k p1610-k1">
            <circle cx="60" cy="130" r="10" className="p1610-ring" />
          </g>
          <g className="p1610-k p1610-k2">
            <line x1="60" y1="130" x2="150" y2="60" className="p1610-e" />
            <line x1="60" y1="130" x2="120" y2="40" className="p1610-e" />
            <line x1="60" y1="130" x2="180" y2="122" className="p1610-e" />
            <line x1="60" y1="130" x2="90" y2="160" className="p1610-e" />
            <line x1="60" y1="130" x2="20" y2="60" className="p1610-e" />
            <text x="160" y="52" className="p1610-d">-38</text>
            <text x="110" y="30" className="p1610-d">-56</text>
            <text x="190" y="116" className="p1610-d">-4</text>
            <text x="104" y="172" className="p1610-d">45</text>
            <text x="30" y="56" className="p1610-d">-120</text>
          </g>
          <g className="p1610-k p1610-k3">
            <path d="M60 130 L125 17.5 A130 130 0 0 1 190 130 Z" className="p1610-w" />
            <circle cx="150" cy="60" r="6" className="p1610-h" />
            <circle cx="120" cy="40" r="6" className="p1610-h" />
            <circle cx="180" cy="122" r="6" className="p1610-h" />
          </g>
          <g className="p1610-k p1610-k4">
            <path d="M60 130 L125 17.5 A130 130 0 0 1 190 130 Z" className="p1610-w" />
            <circle cx="150" cy="60" r="6" className="p1610-h" />
            <circle cx="120" cy="40" r="6" className="p1610-h" />
            <circle cx="180" cy="122" r="6" className="p1610-h" />
            <text x="250" y="30" className="p1610-t">3 + 1</text>
            <text x="250" y="44" className="p1610-d">window + viewer</text>
          </g>
          <circle cx="20" cy="60" r="5" className="p1610-n" />
          <circle cx="90" cy="160" r="5" className="p1610-n" />
        </svg>
        <div className="p1610-caps">
          <div className="p1610-cap p1610-k p1610-k1">A point on the viewer is always visible, whatever the angle.</div>
          <div className="p1610-cap p1610-k p1610-k2">Measure each other point's direction from the viewer, in degrees.</div>
          <div className="p1610-cap p1610-k p1610-k3">Slide a window as wide as the view angle and count the points it holds.</div>
          <div className="p1610-cap p1610-k p1610-k4">The best window holds 3 points; add the point on the viewer.</div>
        </div>
        <div className="p1610-goal">Goal: the most points one view window can cover, plus the points at the viewer.</div>
      </div>
    </>
  )
}
