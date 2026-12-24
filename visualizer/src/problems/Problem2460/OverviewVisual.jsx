const css = `
.ov2460{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2460-title{font-size:0.9rem;color:var(--text-dim)}
.ov2460-stage{display:grid}
.ov2460-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2460-svg{width:100%;height:auto;max-height:190px}
.ov2460-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2460-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2460-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2460-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2460-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2460-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2460-f{fill:var(--primary)}
.ov2460-p{transform-box:fill-box;transform-origin:center;animation:ov2460-pulse 1.6s ease-in-out infinite}
.ov2460-m{animation:ov2460-mv 2s ease-in-out infinite}
.ov2460-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2460-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2460-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2460-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2460-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2460-s0{animation-name:ov2460-k0}
@keyframes ov2460-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2460-s1{animation-name:ov2460-k1}
@keyframes ov2460-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2460-s2{animation-name:ov2460-k2}
@media (prefers-reduced-motion: reduce){.ov2460-s{animation:none!important;opacity:0}.ov2460-s2{animation:none!important;opacity:1}.ov2460-m,.ov2460-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2460" role="img" aria-label="Apply Operations to an Array: double each adjacent equal pair in turn, zero the partner, then shift the nonzero values to the front">
      <style>{css}</style>
      <div className="ov2460-title">Apply Operations to an Array</div>
      <div className="ov2460-stage">
        <div className="ov2460-s ov2460-s0">
          <svg viewBox="0 0 340 170" className="ov2460-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="42.0" y="75.0" className="ov2460-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="92.0" y="75.0" className="ov2460-t">2</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="142.0" y="75.0" className="ov2460-t">2</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="192.0" y="75.0" className="ov2460-t">1</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="242.0" y="75.0" className="ov2460-t">1</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="292.0" y="75.0" className="ov2460-t">0</text></svg>
          <div className="ov2460-cap">Array 1 2 2 1 1 0</div>
        </div>
        <div className="ov2460-s ov2460-s1">
          <svg viewBox="0 0 340 170" className="ov2460-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="42.0" y="75.0" className="ov2460-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2460-h"/><text x="92.0" y="75.0" className="ov2460-t">4</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2460-h"/><text x="142.0" y="75.0" className="ov2460-t">0</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="192.0" y="75.0" className="ov2460-t">1</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="242.0" y="75.0" className="ov2460-t">1</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="292.0" y="75.0" className="ov2460-t">0</text></svg>
          <div className="ov2460-cap">Pair 2 2 doubles to 4 and the second becomes 0</div>
        </div>
        <div className="ov2460-s ov2460-s2">
          <svg viewBox="0 0 340 170" className="ov2460-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="42.0" y="75.0" className="ov2460-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="92.0" y="75.0" className="ov2460-t">4</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2460-a"/><text x="142.0" y="75.0" className="ov2460-t">2</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="192.0" y="75.0" className="ov2460-t">0</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="242.0" y="75.0" className="ov2460-t">0</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2460-b"/><text x="292.0" y="75.0" className="ov2460-t">0</text><text x="170" y="140" className="ov2460-d">zeros move to the end</text></svg>
          <div className="ov2460-cap">Shift nonzero values left: 1 4 2 0 0 0</div>
        </div>
      </div>
      <div className="ov2460-goal">Goal: double each adjacent equal pair in turn, zero the partner, then shift the nonzero values to the front</div>
    </div>
  )
}
