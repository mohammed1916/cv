const css = `
.ov2294{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2294-title{font-size:0.9rem;color:var(--text-dim)}
.ov2294-stage{display:grid}
.ov2294-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2294-svg{width:100%;height:auto;max-height:190px}
.ov2294-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2294-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2294-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2294-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2294-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2294-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2294-f{fill:var(--primary)}
.ov2294-p{transform-box:fill-box;transform-origin:center;animation:ov2294-pulse 1.6s ease-in-out infinite}
.ov2294-m{animation:ov2294-mv 2s ease-in-out infinite}
.ov2294-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2294-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2294-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2294-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2294-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2294-s0{animation-name:ov2294-k0}
@keyframes ov2294-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2294-s1{animation-name:ov2294-k1}
@keyframes ov2294-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2294-s2{animation-name:ov2294-k2}
@keyframes ov2294-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2294-s3{animation-name:ov2294-k3}
@media (prefers-reduced-motion: reduce){.ov2294-s{animation:none!important;opacity:0}.ov2294-s3{animation:none!important;opacity:1}.ov2294-m,.ov2294-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2294" role="img" aria-label="Partition Array Such That Maximum Difference Is K: sort the values, then start a new group whenever a value sits more than k above the group's first value">
      <style>{css}</style>
      <div className="ov2294-title">Partition Array Such That Maximum Difference Is K</div>
      <div className="ov2294-stage">
        <div className="ov2294-s ov2294-s0">
          <svg viewBox="0 0 340 170" className="ov2294-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="42.0" y="75.0" className="ov2294-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="92.0" y="75.0" className="ov2294-t">2</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="142.0" y="75.0" className="ov2294-t">3</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="192.0" y="75.0" className="ov2294-t">5</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="242.0" y="75.0" className="ov2294-t">9</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="292.0" y="75.0" className="ov2294-t">12</text></svg>
          <div className="ov2294-cap">Sort the values: 1 2 3 5 9 12, and k = 3</div>
        </div>
        <div className="ov2294-s ov2294-s1">
          <svg viewBox="0 0 340 170" className="ov2294-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2294-h"/><text x="42.0" y="75.0" className="ov2294-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2294-h"/><text x="92.0" y="75.0" className="ov2294-t">2</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2294-h"/><text x="142.0" y="75.0" className="ov2294-t">3</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="192.0" y="75.0" className="ov2294-t">5</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="242.0" y="75.0" className="ov2294-t">9</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="292.0" y="75.0" className="ov2294-t">12</text></svg>
          <div className="ov2294-cap">Group starting at 1 takes 2 and 3; 5 is 4 above 1, so it starts a new group</div>
        </div>
        <div className="ov2294-s ov2294-s2">
          <svg viewBox="0 0 340 170" className="ov2294-svg" role="presentation"><rect x="170" y="50" width="44" height="40" rx="6" className="ov2294-h"/><text x="192.0" y="75.0" className="ov2294-t">5</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="242.0" y="75.0" className="ov2294-t">9</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2294-b"/><text x="292.0" y="75.0" className="ov2294-t">12</text></svg>
          <div className="ov2294-cap">Group starting at 5 is alone because 9 is 4 above it</div>
        </div>
        <div className="ov2294-s ov2294-s3">
          <svg viewBox="0 0 340 170" className="ov2294-svg" role="presentation"><rect x="220" y="50" width="44" height="40" rx="6" className="ov2294-h"/><text x="242.0" y="75.0" className="ov2294-t">9</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2294-h"/><text x="292.0" y="75.0" className="ov2294-t">12</text><text x="170" y="120" className="ov2294-t">3 groups</text></svg>
          <div className="ov2294-cap">Group starting at 9 takes 12 (3 above), so 3 groups total</div>
        </div>
      </div>
      <div className="ov2294-goal">Goal: sort the values, then start a new group whenever a value sits more than k above the group's first value</div>
    </div>
  )
}
