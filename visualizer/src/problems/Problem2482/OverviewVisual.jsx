const css = `
.ov2482{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2482-title{font-size:0.9rem;color:var(--text-dim)}
.ov2482-stage{display:grid}
.ov2482-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2482-svg{width:100%;height:auto;max-height:190px}
.ov2482-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2482-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2482-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2482-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2482-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2482-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2482-f{fill:var(--primary)}
.ov2482-p{transform-box:fill-box;transform-origin:center;animation:ov2482-pulse 1.6s ease-in-out infinite}
.ov2482-m{animation:ov2482-mv 2s ease-in-out infinite}
.ov2482-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2482-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2482-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2482-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2482-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2482-s0{animation-name:ov2482-k0}
@keyframes ov2482-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2482-s1{animation-name:ov2482-k1}
@keyframes ov2482-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2482-s2{animation-name:ov2482-k2}
@media (prefers-reduced-motion: reduce){.ov2482-s{animation:none!important;opacity:0}.ov2482-s2{animation:none!important;opacity:1}.ov2482-m,.ov2482-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2482" role="img" aria-label="Difference Between Ones and Zeros in Row and Column: count ones and zeros once per row and column, then combine the four tallies for each cell">
      <style>{css}</style>
      <div className="ov2482-title">Difference Between Ones and Zeros in Row and Column</div>
      <div className="ov2482-stage">
        <div className="ov2482-s ov2482-s0">
          <svg viewBox="0 0 340 170" className="ov2482-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2482-b"/><text x="45.0" y="39.0" className="ov2482-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2482-b"/><text x="79.0" y="39.0" className="ov2482-t">0</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2482-b"/><text x="113.0" y="39.0" className="ov2482-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2482-b"/><text x="45.0" y="73.0" className="ov2482-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2482-b"/><text x="79.0" y="73.0" className="ov2482-t">0</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2482-b"/><text x="113.0" y="73.0" className="ov2482-t">1</text></svg>
          <div className="ov2482-cap">A 2 by 3 binary grid</div>
        </div>
        <div className="ov2482-s ov2482-s1">
          <svg viewBox="0 0 340 170" className="ov2482-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2482-h"/><text x="45.0" y="39.0" className="ov2482-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2482-h"/><text x="79.0" y="39.0" className="ov2482-t">0</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2482-h"/><text x="113.0" y="39.0" className="ov2482-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2482-b"/><text x="45.0" y="73.0" className="ov2482-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2482-h"/><text x="79.0" y="73.0" className="ov2482-t">0</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2482-b"/><text x="113.0" y="73.0" className="ov2482-t">1</text></svg>
          <div className="ov2482-cap">Row 0 has 2 ones and 1 zero; column 1 has 0 ones</div>
        </div>
        <div className="ov2482-s ov2482-s2">
          <svg viewBox="0 0 340 170" className="ov2482-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2482-a"/><text x="45.0" y="39.0" className="ov2482-t">0</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2482-a"/><text x="79.0" y="39.0" className="ov2482-t">-1</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2482-a"/><text x="113.0" y="39.0" className="ov2482-t">0</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2482-a"/><text x="45.0" y="73.0" className="ov2482-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2482-a"/><text x="79.0" y="73.0" className="ov2482-t">-2</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2482-a"/><text x="113.0" y="73.0" className="ov2482-t">0</text><text x="170" y="160" className="ov2482-t">cell values</text></svg>
          <div className="ov2482-cap">Each cell is ones in row plus ones in column minus zeros in row minus zeros in column</div>
        </div>
      </div>
      <div className="ov2482-goal">Goal: count ones and zeros once per row and column, then combine the four tallies for each cell</div>
    </div>
  )
}
