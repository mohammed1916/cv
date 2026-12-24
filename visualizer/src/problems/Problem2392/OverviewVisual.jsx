const css = `
.ov2392{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2392-title{font-size:0.9rem;color:var(--text-dim)}
.ov2392-stage{display:grid}
.ov2392-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2392-svg{width:100%;height:auto;max-height:190px}
.ov2392-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2392-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2392-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2392-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2392-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2392-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2392-f{fill:var(--primary)}
.ov2392-p{transform-box:fill-box;transform-origin:center;animation:ov2392-pulse 1.6s ease-in-out infinite}
.ov2392-m{animation:ov2392-mv 2s ease-in-out infinite}
.ov2392-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2392-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2392-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2392-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2392-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2392-s0{animation-name:ov2392-k0}
@keyframes ov2392-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2392-s1{animation-name:ov2392-k1}
@keyframes ov2392-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2392-s2{animation-name:ov2392-k2}
@media (prefers-reduced-motion: reduce){.ov2392-s{animation:none!important;opacity:0}.ov2392-s2{animation:none!important;opacity:1}.ov2392-m,.ov2392-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2392" role="img" aria-label="Build a Matrix With Conditions: place each value in a row from one ordering and a column from another, so both sets of conditions hold">
      <style>{css}</style>
      <div className="ov2392-title">Build a Matrix With Conditions</div>
      <div className="ov2392-stage">
        <div className="ov2392-s ov2392-s0">
          <svg viewBox="0 0 340 170" className="ov2392-svg" role="presentation"><text x="170" y="50" className="ov2392-t">row order: 1, 2, 3</text><text x="170" y="90" className="ov2392-t">column order: 3, 1, 2</text></svg>
          <div className="ov2392-cap">Row conditions: 1 above 2, 2 above 3; column conditions: 3 left of 1</div>
        </div>
        <div className="ov2392-s ov2392-s1">
          <svg viewBox="0 0 340 170" className="ov2392-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2392-b"/><rect x="64" y="20" width="30" height="30" rx="4" className="ov2392-b"/><rect x="98" y="20" width="30" height="30" rx="4" className="ov2392-b"/><rect x="30" y="54" width="30" height="30" rx="4" className="ov2392-b"/><rect x="64" y="54" width="30" height="30" rx="4" className="ov2392-b"/><rect x="98" y="54" width="30" height="30" rx="4" className="ov2392-b"/><rect x="30" y="88" width="30" height="30" rx="4" className="ov2392-b"/><rect x="64" y="88" width="30" height="30" rx="4" className="ov2392-b"/><rect x="98" y="88" width="30" height="30" rx="4" className="ov2392-b"/></svg>
          <div className="ov2392-cap">Each value's row comes from the row order; its column from the column order</div>
        </div>
        <div className="ov2392-s ov2392-s2">
          <svg viewBox="0 0 340 170" className="ov2392-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2392-b"/><rect x="64" y="20" width="30" height="30" rx="4" className="ov2392-h"/><text x="79.0" y="39.0" className="ov2392-t">1</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2392-b"/><rect x="30" y="54" width="30" height="30" rx="4" className="ov2392-b"/><rect x="64" y="54" width="30" height="30" rx="4" className="ov2392-b"/><rect x="98" y="54" width="30" height="30" rx="4" className="ov2392-h"/><text x="113.0" y="73.0" className="ov2392-t">2</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2392-h"/><text x="45.0" y="107.0" className="ov2392-t">3</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2392-b"/><rect x="98" y="88" width="30" height="30" rx="4" className="ov2392-b"/></svg>
          <div className="ov2392-cap">Fill the diagonal-like grid: 1 at row 0, col 1; 2 at row 1, col 2; 3 at row 2, col 0</div>
        </div>
      </div>
      <div className="ov2392-goal">Goal: place each value in a row from one ordering and a column from another, so both sets of conditions hold</div>
    </div>
  )
}
