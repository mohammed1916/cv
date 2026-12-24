const css = `
.ov2304{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2304-title{font-size:0.9rem;color:var(--text-dim)}
.ov2304-stage{display:grid}
.ov2304-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2304-svg{width:100%;height:auto;max-height:190px}
.ov2304-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2304-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2304-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2304-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2304-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2304-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2304-f{fill:var(--primary)}
.ov2304-p{transform-box:fill-box;transform-origin:center;animation:ov2304-pulse 1.6s ease-in-out infinite}
.ov2304-m{animation:ov2304-mv 2s ease-in-out infinite}
.ov2304-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2304-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2304-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2304-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2304-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2304-s0{animation-name:ov2304-k0}
@keyframes ov2304-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2304-s1{animation-name:ov2304-k1}
@keyframes ov2304-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2304-s2{animation-name:ov2304-k2}
@keyframes ov2304-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2304-s3{animation-name:ov2304-k3}
@media (prefers-reduced-motion: reduce){.ov2304-s{animation:none!important;opacity:0}.ov2304-s3{animation:none!important;opacity:1}.ov2304-m,.ov2304-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2304" role="img" aria-label="Minimum Path Cost in a Grid: each cell takes its own value plus the cheapest arrival from the row above, including the move cost, and the last row gives the answer">
      <style>{css}</style>
      <div className="ov2304-title">Minimum Path Cost in a Grid</div>
      <div className="ov2304-stage">
        <div className="ov2304-s ov2304-s0">
          <svg viewBox="0 0 340 170" className="ov2304-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="87.0" y="75.0" className="ov2304-t">5</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="147.0" y="75.0" className="ov2304-t">1</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="207.0" y="75.0" className="ov2304-t">3</text><text x="170" y="120" className="ov2304-d">row 0 = cell values</text></svg>
          <div className="ov2304-cap">Start with row 0: 5 1 3 (each cell is a starting point)</div>
        </div>
        <div className="ov2304-s ov2304-s1">
          <svg viewBox="0 0 340 170" className="ov2304-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="87.0" y="75.0" className="ov2304-t">5</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="147.0" y="75.0" className="ov2304-t">1</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="207.0" y="75.0" className="ov2304-t">3</text><rect x="60" y="100" width="54" height="40" rx="6" className="ov2304-h"/><text x="87.0" y="125.0" className="ov2304-t">2</text><rect x="120" y="100" width="54" height="40" rx="6" className="ov2304-b"/><text x="147.0" y="125.0" className="ov2304-t">6</text><rect x="180" y="100" width="54" height="40" rx="6" className="ov2304-b"/><text x="207.0" y="125.0" className="ov2304-t">4</text></svg>
          <div className="ov2304-cap">Row 1 cell (1,0) = 2 + cheapest of 5 and 1 plus move cost</div>
        </div>
        <div className="ov2304-s ov2304-s2">
          <svg viewBox="0 0 340 170" className="ov2304-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="87.0" y="75.0" className="ov2304-t">5</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="147.0" y="75.0" className="ov2304-t">1</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="207.0" y="75.0" className="ov2304-t">3</text><rect x="60" y="100" width="54" height="40" rx="6" className="ov2304-h"/><text x="87.0" y="125.0" className="ov2304-t">2</text><rect x="120" y="100" width="54" height="40" rx="6" className="ov2304-h"/><text x="147.0" y="125.0" className="ov2304-t">6</text><rect x="180" y="100" width="54" height="40" rx="6" className="ov2304-h"/><text x="207.0" y="125.0" className="ov2304-t">4</text></svg>
          <div className="ov2304-cap">Each cell of row 1 is filled the same way</div>
        </div>
        <div className="ov2304-s ov2304-s3">
          <svg viewBox="0 0 340 170" className="ov2304-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="87.0" y="75.0" className="ov2304-t">5</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="147.0" y="75.0" className="ov2304-t">1</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2304-b"/><text x="207.0" y="75.0" className="ov2304-t">3</text><rect x="60" y="100" width="54" height="40" rx="6" className="ov2304-b"/><text x="87.0" y="125.0" className="ov2304-t">2</text><rect x="120" y="100" width="54" height="40" rx="6" className="ov2304-b"/><text x="147.0" y="125.0" className="ov2304-t">6</text><rect x="180" y="100" width="54" height="40" rx="6" className="ov2304-a"/><text x="207.0" y="125.0" className="ov2304-t">4</text></svg>
          <div className="ov2304-cap">The smallest cell in the last row is the answer</div>
        </div>
      </div>
      <div className="ov2304-goal">Goal: each cell takes its own value plus the cheapest arrival from the row above, including the move cost, and the last row gives the answer</div>
    </div>
  )
}
