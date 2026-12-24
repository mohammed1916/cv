const css = `
.ov2320{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2320-title{font-size:0.9rem;color:var(--text-dim)}
.ov2320-stage{display:grid}
.ov2320-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2320-svg{width:100%;height:auto;max-height:190px}
.ov2320-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2320-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2320-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2320-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2320-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2320-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2320-f{fill:var(--primary)}
.ov2320-p{transform-box:fill-box;transform-origin:center;animation:ov2320-pulse 1.6s ease-in-out infinite}
.ov2320-m{animation:ov2320-mv 2s ease-in-out infinite}
.ov2320-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2320-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2320-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2320-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2320-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2320-s0{animation-name:ov2320-k0}
@keyframes ov2320-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2320-s1{animation-name:ov2320-k1}
@keyframes ov2320-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2320-s2{animation-name:ov2320-k2}
@media (prefers-reduced-motion: reduce){.ov2320-s{animation:none!important;opacity:0}.ov2320-s2{animation:none!important;opacity:1}.ov2320-m,.ov2320-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2320" role="img" aria-label="Count Number of Ways to Place Houses: one side of the street counts placements with no two neighbouring houses; the two sides are independent, so multiply the count by itself">
      <style>{css}</style>
      <div className="ov2320-title">Count Number of Ways to Place Houses</div>
      <div className="ov2320-stage">
        <div className="ov2320-s ov2320-s0">
          <svg viewBox="0 0 340 170" className="ov2320-svg" role="presentation"><rect x="100" y="50" width="44" height="40" rx="6" className="ov2320-b"/><text x="122.0" y="75.0" className="ov2320-t">0</text><rect x="150" y="50" width="44" height="40" rx="6" className="ov2320-b"/><text x="172.0" y="75.0" className="ov2320-t">0</text><text x="170" y="120" className="ov2320-d">3 placements per side</text></svg>
          <div className="ov2320-cap">One side with 2 plots: empty, house 1, house 2 are the options</div>
        </div>
        <div className="ov2320-s ov2320-s1">
          <svg viewBox="0 0 340 170" className="ov2320-svg" role="presentation"><rect x="100" y="50" width="44" height="40" rx="6" className="ov2320-h"/><text x="122.0" y="75.0" className="ov2320-t">0</text><rect x="150" y="50" width="44" height="40" rx="6" className="ov2320-h"/><text x="172.0" y="75.0" className="ov2320-t">0</text><rect x="100" y="90" width="44" height="40" rx="6" className="ov2320-b"/><text x="122.0" y="115.0" className="ov2320-t">0</text><rect x="150" y="90" width="44" height="40" rx="6" className="ov2320-b"/><text x="172.0" y="115.0" className="ov2320-t">0</text></svg>
          <div className="ov2320-cap">Two sides, each 3 options: 3 times 3 = 9 combinations</div>
        </div>
        <div className="ov2320-s ov2320-s2">
          <svg viewBox="0 0 340 170" className="ov2320-svg" role="presentation"><text x="170" y="150" className="ov2320-t">answer 9</text></svg>
          <div className="ov2320-cap">Answer 9 placements on the whole street</div>
        </div>
      </div>
      <div className="ov2320-goal">Goal: one side of the street counts placements with no two neighbouring houses; the two sides are independent, so multiply the count by itself</div>
    </div>
  )
}
