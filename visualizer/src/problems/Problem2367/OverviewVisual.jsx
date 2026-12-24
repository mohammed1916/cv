const css = `
.ov2367{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2367-title{font-size:0.9rem;color:var(--text-dim)}
.ov2367-stage{display:grid}
.ov2367-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2367-svg{width:100%;height:auto;max-height:190px}
.ov2367-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2367-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2367-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2367-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2367-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2367-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2367-f{fill:var(--primary)}
.ov2367-p{transform-box:fill-box;transform-origin:center;animation:ov2367-pulse 1.6s ease-in-out infinite}
.ov2367-m{animation:ov2367-mv 2s ease-in-out infinite}
.ov2367-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2367-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2367-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2367-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2367-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2367-s0{animation-name:ov2367-k0}
@keyframes ov2367-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2367-s1{animation-name:ov2367-k1}
@keyframes ov2367-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2367-s2{animation-name:ov2367-k2}
@media (prefers-reduced-motion: reduce){.ov2367-s{animation:none!important;opacity:0}.ov2367-s2{animation:none!important;opacity:1}.ov2367-m,.ov2367-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2367" role="img" aria-label="Number of Arithmetic Triplets: put the values in a set, then check each value in constant time for the two values at the fixed difference">
      <style>{css}</style>
      <div className="ov2367-title">Number of Arithmetic Triplets</div>
      <div className="ov2367-stage">
        <div className="ov2367-s ov2367-s0">
          <svg viewBox="0 0 340 170" className="ov2367-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="42.0" y="75.0" className="ov2367-t">0</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="92.0" y="75.0" className="ov2367-t">1</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="142.0" y="75.0" className="ov2367-t">4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="192.0" y="75.0" className="ov2367-t">6</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="242.0" y="75.0" className="ov2367-t">7</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="292.0" y="75.0" className="ov2367-t">10</text></svg>
          <div className="ov2367-cap">Values 0 1 4 6 7 10 and difference 3</div>
        </div>
        <div className="ov2367-s ov2367-s1">
          <svg viewBox="0 0 340 170" className="ov2367-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="42.0" y="75.0" className="ov2367-t">0</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2367-h"/><text x="92.0" y="75.0" className="ov2367-t">1</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2367-h"/><text x="142.0" y="75.0" className="ov2367-t">4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="192.0" y="75.0" className="ov2367-t">6</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="242.0" y="75.0" className="ov2367-t">7</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="292.0" y="75.0" className="ov2367-t">10</text><text x="170" y="140" className="ov2367-d">set lookups</text></svg>
          <div className="ov2367-cap">For value 1: is 1 minus 3 and 1 plus 3 in the set? 4 is there; for 4 check 1 and 7</div>
        </div>
        <div className="ov2367-s ov2367-s2">
          <svg viewBox="0 0 340 170" className="ov2367-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2367-h"/><text x="42.0" y="75.0" className="ov2367-t">0</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="92.0" y="75.0" className="ov2367-t">1</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="142.0" y="75.0" className="ov2367-t">4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2367-h"/><text x="192.0" y="75.0" className="ov2367-t">6</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2367-h"/><text x="242.0" y="75.0" className="ov2367-t">7</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2367-b"/><text x="292.0" y="75.0" className="ov2367-t">10</text><text x="170" y="160" className="ov2367-t">answer 2</text></svg>
          <div className="ov2367-cap">Triplets (0,3,6)? 6 and 1? answer counts each valid triplet</div>
        </div>
      </div>
      <div className="ov2367-goal">Goal: put the values in a set, then check each value in constant time for the two values at the fixed difference</div>
    </div>
  )
}
