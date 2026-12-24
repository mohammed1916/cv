const css = `
.ov2328{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2328-title{font-size:0.9rem;color:var(--text-dim)}
.ov2328-stage{display:grid}
.ov2328-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2328-svg{width:100%;height:auto;max-height:190px}
.ov2328-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2328-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2328-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2328-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2328-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2328-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2328-f{fill:var(--primary)}
.ov2328-p{transform-box:fill-box;transform-origin:center;animation:ov2328-pulse 1.6s ease-in-out infinite}
.ov2328-m{animation:ov2328-mv 2s ease-in-out infinite}
.ov2328-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2328-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2328-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2328-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2328-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2328-s0{animation-name:ov2328-k0}
@keyframes ov2328-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2328-s1{animation-name:ov2328-k1}
@keyframes ov2328-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2328-s2{animation-name:ov2328-k2}
@media (prefers-reduced-motion: reduce){.ov2328-s{animation:none!important;opacity:0}.ov2328-s2{animation:none!important;opacity:1}.ov2328-m,.ov2328-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2328" role="img" aria-label="Number of Increasing Paths in a Grid: memoize how many strictly increasing paths start at each cell, so every cell is solved once">
      <style>{css}</style>
      <div className="ov2328-title">Number of Increasing Paths in a Grid</div>
      <div className="ov2328-stage">
        <div className="ov2328-s ov2328-s0">
          <svg viewBox="0 0 340 170" className="ov2328-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2328-b"/><text x="45.0" y="39.0" className="ov2328-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2328-b"/><text x="79.0" y="39.0" className="ov2328-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2328-b"/><text x="113.0" y="39.0" className="ov2328-t">3</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2328-b"/><text x="45.0" y="73.0" className="ov2328-t">6</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2328-b"/><text x="79.0" y="73.0" className="ov2328-t">5</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2328-b"/><text x="113.0" y="73.0" className="ov2328-t">4</text></svg>
          <div className="ov2328-cap">Grid of values: each step must go to a strictly larger neighbour</div>
        </div>
        <div className="ov2328-s ov2328-s1">
          <svg viewBox="0 0 340 170" className="ov2328-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2328-h"/><text x="45.0" y="39.0" className="ov2328-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2328-h"/><text x="79.0" y="39.0" className="ov2328-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2328-b"/><text x="113.0" y="39.0" className="ov2328-t">3</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2328-h"/><text x="45.0" y="73.0" className="ov2328-t">6</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2328-b"/><text x="79.0" y="73.0" className="ov2328-t">5</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2328-b"/><text x="113.0" y="73.0" className="ov2328-t">4</text></svg>
          <div className="ov2328-cap">Solve cell 1: paths from 1 reach 2 and 6, memoized</div>
        </div>
        <div className="ov2328-s ov2328-s2">
          <svg viewBox="0 0 340 170" className="ov2328-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2328-a"/><text x="45.0" y="39.0" className="ov2328-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2328-b"/><text x="79.0" y="39.0" className="ov2328-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2328-b"/><text x="113.0" y="39.0" className="ov2328-t">3</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2328-b"/><text x="45.0" y="73.0" className="ov2328-t">6</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2328-b"/><text x="79.0" y="73.0" className="ov2328-t">5</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2328-b"/><text x="113.0" y="73.0" className="ov2328-t">4</text><text x="170" y="160" className="ov2328-d">memo reuse</text></svg>
          <div className="ov2328-cap">Each cell stores its count once; reuse avoids repeats</div>
        </div>
      </div>
      <div className="ov2328-goal">Goal: memoize how many strictly increasing paths start at each cell, so every cell is solved once</div>
    </div>
  )
}
