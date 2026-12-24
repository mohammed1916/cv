const css = `
.ov2371{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2371-title{font-size:0.9rem;color:var(--text-dim)}
.ov2371-stage{display:grid}
.ov2371-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2371-svg{width:100%;height:auto;max-height:190px}
.ov2371-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2371-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2371-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2371-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2371-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2371-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2371-f{fill:var(--primary)}
.ov2371-p{transform-box:fill-box;transform-origin:center;animation:ov2371-pulse 1.6s ease-in-out infinite}
.ov2371-m{animation:ov2371-mv 2s ease-in-out infinite}
.ov2371-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2371-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2371-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2371-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2371-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2371-s0{animation-name:ov2371-k0}
@keyframes ov2371-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2371-s1{animation-name:ov2371-k1}
@keyframes ov2371-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2371-s2{animation-name:ov2371-k2}
@media (prefers-reduced-motion: reduce){.ov2371-s{animation:none!important;opacity:0}.ov2371-s2{animation:none!important;opacity:1}.ov2371-m,.ov2371-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2371" role="img" aria-label="Minimize Maximum Value in a Grid: place cells from smallest to largest; each takes one more than the larger of its row and column maximum">
      <style>{css}</style>
      <div className="ov2371-title">Minimize Maximum Value in a Grid</div>
      <div className="ov2371-stage">
        <div className="ov2371-s ov2371-s0">
          <svg viewBox="0 0 340 170" className="ov2371-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2371-b"/><text x="45.0" y="39.0" className="ov2371-t">3</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2371-b"/><text x="79.0" y="39.0" className="ov2371-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2371-b"/><text x="45.0" y="73.0" className="ov2371-t">2</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2371-b"/><text x="79.0" y="73.0" className="ov2371-t">4</text></svg>
          <div className="ov2371-cap">Grid of distinct values, placed smallest first</div>
        </div>
        <div className="ov2371-s ov2371-s1">
          <svg viewBox="0 0 340 170" className="ov2371-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2371-b"/><rect x="64" y="20" width="30" height="30" rx="4" className="ov2371-b"/><rect x="30" y="54" width="30" height="30" rx="4" className="ov2371-b"/><rect x="64" y="54" width="30" height="30" rx="4" className="ov2371-b"/><text x="170" y="150" className="ov2371-d">cell 1 gets value 1</text></svg>
          <div className="ov2371-cap">Smallest value 1 becomes 1; row and column maxima update</div>
        </div>
        <div className="ov2371-s ov2371-s2">
          <svg viewBox="0 0 340 170" className="ov2371-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2371-h"/><text x="45.0" y="39.0" className="ov2371-t">2</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2371-b"/><text x="79.0" y="39.0" className="ov2371-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2371-b"/><text x="45.0" y="73.0" className="ov2371-t">1</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2371-b"/><text x="79.0" y="73.0" className="ov2371-t">3</text><text x="170" y="160" className="ov2371-t">largest placed value 3</text></svg>
          <div className="ov2371-cap">Value 2 sits in a row with max 1 and column max 1, so it becomes 2; final maximum is 3</div>
        </div>
      </div>
      <div className="ov2371-goal">Goal: place cells from smallest to largest; each takes one more than the larger of its row and column maximum</div>
    </div>
  )
}
