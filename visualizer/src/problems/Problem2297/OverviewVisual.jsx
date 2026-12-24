const css = `
.ov2297{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2297-title{font-size:0.9rem;color:var(--text-dim)}
.ov2297-stage{display:grid}
.ov2297-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2297-svg{width:100%;height:auto;max-height:190px}
.ov2297-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2297-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2297-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2297-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2297-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2297-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2297-f{fill:var(--primary)}
.ov2297-p{transform-box:fill-box;transform-origin:center;animation:ov2297-pulse 1.6s ease-in-out infinite}
.ov2297-m{animation:ov2297-mv 2s ease-in-out infinite}
.ov2297-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2297-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2297-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2297-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2297-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2297-s0{animation-name:ov2297-k0}
@keyframes ov2297-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2297-s1{animation-name:ov2297-k1}
@keyframes ov2297-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2297-s2{animation-name:ov2297-k2}
@media (prefers-reduced-motion: reduce){.ov2297-s{animation:none!important;opacity:0}.ov2297-s2{animation:none!important;opacity:1}.ov2297-m,.ov2297-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2297" role="img" aria-label="Jump Game VIII: each index takes the cheapest legal source from earlier positions, and two monotonic stacks make the search quick">
      <style>{css}</style>
      <div className="ov2297-title">Jump Game VIII</div>
      <div className="ov2297-stage">
        <div className="ov2297-s ov2297-s0">
          <svg viewBox="0 0 340 170" className="ov2297-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="42.0" y="75.0" className="ov2297-t">3</text><text x="42.0" y="106" className="ov2297-d">c3</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="92.0" y="75.0" className="ov2297-t">1</text><text x="92.0" y="106" className="ov2297-d">c1</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="142.0" y="75.0" className="ov2297-t">4</text><text x="142.0" y="106" className="ov2297-d">c4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="192.0" y="75.0" className="ov2297-t">2</text><text x="192.0" y="106" className="ov2297-d">c2</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="242.0" y="75.0" className="ov2297-t">5</text><text x="242.0" y="106" className="ov2297-d">c5</text></svg>
          <div className="ov2297-cap">Each index has a value and a cost to be reached from earlier indexes</div>
        </div>
        <div className="ov2297-s ov2297-s1">
          <svg viewBox="0 0 340 170" className="ov2297-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2297-h"/><text x="42.0" y="75.0" className="ov2297-t">3</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="92.0" y="75.0" className="ov2297-t">1</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2297-h"/><text x="142.0" y="75.0" className="ov2297-t">4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="192.0" y="75.0" className="ov2297-t">2</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="242.0" y="75.0" className="ov2297-t">5</text><text x="170" y="120" className="ov2297-d">stack keeps candidates in order</text></svg>
          <div className="ov2297-cap">A monotonic stack keeps only the useful earlier sources</div>
        </div>
        <div className="ov2297-s ov2297-s2">
          <svg viewBox="0 0 340 170" className="ov2297-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="42.0" y="75.0" className="ov2297-t">3</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="92.0" y="75.0" className="ov2297-t">1</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2297-h"/><text x="142.0" y="75.0" className="ov2297-t">4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2297-b"/><text x="192.0" y="75.0" className="ov2297-t">2</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2297-a"/><text x="242.0" y="75.0" className="ov2297-t">5</text></svg>
          <div className="ov2297-cap">Index 4 takes the cheapest source still on the stack</div>
        </div>
      </div>
      <div className="ov2297-goal">Goal: each index takes the cheapest legal source from earlier positions, and two monotonic stacks make the search quick</div>
    </div>
  )
}
