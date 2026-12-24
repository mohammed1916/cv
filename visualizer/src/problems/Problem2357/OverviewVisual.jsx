const css = `
.ov2357{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2357-title{font-size:0.9rem;color:var(--text-dim)}
.ov2357-stage{display:grid}
.ov2357-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2357-svg{width:100%;height:auto;max-height:190px}
.ov2357-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2357-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2357-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2357-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2357-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2357-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2357-f{fill:var(--primary)}
.ov2357-p{transform-box:fill-box;transform-origin:center;animation:ov2357-pulse 1.6s ease-in-out infinite}
.ov2357-m{animation:ov2357-mv 2s ease-in-out infinite}
.ov2357-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2357-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2357-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2357-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2357-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2357-s0{animation-name:ov2357-k0}
@keyframes ov2357-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2357-s1{animation-name:ov2357-k1}
@keyframes ov2357-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2357-s2{animation-name:ov2357-k2}
@media (prefers-reduced-motion: reduce){.ov2357-s{animation:none!important;opacity:0}.ov2357-s2{animation:none!important;opacity:1}.ov2357-m,.ov2357-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2357" role="img" aria-label="Make Array Zero by Subtracting Equal Amounts: each step removes the smallest positive value from every positive entry, so the answer is the count of distinct positive values">
      <style>{css}</style>
      <div className="ov2357-title">Make Array Zero by Subtracting Equal Amounts</div>
      <div className="ov2357-stage">
        <div className="ov2357-s ov2357-s0">
          <svg viewBox="0 0 340 170" className="ov2357-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2357-b"/><text x="42.0" y="75.0" className="ov2357-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2357-b"/><text x="92.0" y="75.0" className="ov2357-t">5</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2357-b"/><text x="142.0" y="75.0" className="ov2357-t">5</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2357-b"/><text x="192.0" y="75.0" className="ov2357-t">2</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2357-b"/><text x="242.0" y="75.0" className="ov2357-t">7</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2357-b"/><text x="292.0" y="75.0" className="ov2357-t">0</text></svg>
          <div className="ov2357-cap">Values 1 5 5 2 7 0 (zero is already done)</div>
        </div>
        <div className="ov2357-s ov2357-s1">
          <svg viewBox="0 0 340 170" className="ov2357-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="42.0" y="75.0" className="ov2357-t">0</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="92.0" y="75.0" className="ov2357-t">4</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="142.0" y="75.0" className="ov2357-t">4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="192.0" y="75.0" className="ov2357-t">1</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="242.0" y="75.0" className="ov2357-t">6</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="292.0" y="75.0" className="ov2357-t">0</text></svg>
          <div className="ov2357-cap">Subtract the smallest positive, 1, from every positive value</div>
        </div>
        <div className="ov2357-s ov2357-s2">
          <svg viewBox="0 0 340 170" className="ov2357-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2357-b"/><text x="42.0" y="75.0" className="ov2357-t">0</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="92.0" y="75.0" className="ov2357-t">4</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="142.0" y="75.0" className="ov2357-t">4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="192.0" y="75.0" className="ov2357-t">1</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2357-h"/><text x="242.0" y="75.0" className="ov2357-t">6</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2357-b"/><text x="292.0" y="75.0" className="ov2357-t">0</text><text x="170" y="140" className="ov2357-t">answer 4 distinct values</text></svg>
          <div className="ov2357-cap">Distinct positive values remaining: 4, 1, 6 are three steps</div>
        </div>
      </div>
      <div className="ov2357-goal">Goal: each step removes the smallest positive value from every positive entry, so the answer is the count of distinct positive values</div>
    </div>
  )
}
