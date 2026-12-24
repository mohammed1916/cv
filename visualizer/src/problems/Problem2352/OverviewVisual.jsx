const css = `
.ov2352{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2352-title{font-size:0.9rem;color:var(--text-dim)}
.ov2352-stage{display:grid}
.ov2352-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2352-svg{width:100%;height:auto;max-height:190px}
.ov2352-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2352-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2352-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2352-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2352-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2352-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2352-f{fill:var(--primary)}
.ov2352-p{transform-box:fill-box;transform-origin:center;animation:ov2352-pulse 1.6s ease-in-out infinite}
.ov2352-m{animation:ov2352-mv 2s ease-in-out infinite}
.ov2352-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2352-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2352-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2352-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2352-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2352-s0{animation-name:ov2352-k0}
@keyframes ov2352-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2352-s1{animation-name:ov2352-k1}
@keyframes ov2352-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2352-s2{animation-name:ov2352-k2}
@media (prefers-reduced-motion: reduce){.ov2352-s{animation:none!important;opacity:0}.ov2352-s2{animation:none!important;opacity:1}.ov2352-m,.ov2352-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2352" role="img" aria-label="Equal Row and Column Pairs: store each column as a key in a map, then look up each row to count pairs that match exactly">
      <style>{css}</style>
      <div className="ov2352-title">Equal Row and Column Pairs</div>
      <div className="ov2352-stage">
        <div className="ov2352-s ov2352-s0">
          <svg viewBox="0 0 340 170" className="ov2352-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2352-b"/><text x="45.0" y="39.0" className="ov2352-t">4</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2352-b"/><text x="79.0" y="39.0" className="ov2352-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2352-b"/><text x="45.0" y="73.0" className="ov2352-t">1</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2352-b"/><text x="79.0" y="73.0" className="ov2352-t">4</text></svg>
          <div className="ov2352-cap">A 2 by 2 grid: rows and columns to compare</div>
        </div>
        <div className="ov2352-s ov2352-s1">
          <svg viewBox="0 0 340 170" className="ov2352-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2352-h"/><text x="45.0" y="39.0" className="ov2352-t">4</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2352-h"/><text x="79.0" y="39.0" className="ov2352-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2352-h"/><text x="45.0" y="73.0" className="ov2352-t">1</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2352-b"/><text x="79.0" y="73.0" className="ov2352-t">4</text><text x="170" y="150" className="ov2352-d">match 1</text></svg>
          <div className="ov2352-cap">Column 0 reads 4 1 and row 0 reads 4 1: they match</div>
        </div>
        <div className="ov2352-s ov2352-s2">
          <svg viewBox="0 0 340 170" className="ov2352-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2352-b"/><text x="45.0" y="39.0" className="ov2352-t">4</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2352-a"/><text x="79.0" y="39.0" className="ov2352-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2352-a"/><text x="45.0" y="73.0" className="ov2352-t">1</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2352-a"/><text x="79.0" y="73.0" className="ov2352-t">4</text><text x="170" y="150" className="ov2352-t">answer 2</text></svg>
          <div className="ov2352-cap">Column 1 reads 1 4 and row 1 reads 1 4: a second match, total 2</div>
        </div>
      </div>
      <div className="ov2352-goal">Goal: store each column as a key in a map, then look up each row to count pairs that match exactly</div>
    </div>
  )
}
