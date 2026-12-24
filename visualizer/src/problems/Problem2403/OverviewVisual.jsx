const css = `
.ov2403{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2403-title{font-size:0.9rem;color:var(--text-dim)}
.ov2403-stage{display:grid}
.ov2403-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2403-svg{width:100%;height:auto;max-height:190px}
.ov2403-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2403-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2403-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2403-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2403-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2403-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2403-f{fill:var(--primary)}
.ov2403-p{transform-box:fill-box;transform-origin:center;animation:ov2403-pulse 1.6s ease-in-out infinite}
.ov2403-m{animation:ov2403-mv 2s ease-in-out infinite}
.ov2403-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2403-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2403-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2403-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2403-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2403-s0{animation-name:ov2403-k0}
@keyframes ov2403-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2403-s1{animation-name:ov2403-k1}
@keyframes ov2403-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2403-s2{animation-name:ov2403-k2}
@media (prefers-reduced-motion: reduce){.ov2403-s{animation:none!important;opacity:0}.ov2403-s2{animation:none!important;opacity:1}.ov2403-m,.ov2403-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2403" role="img" aria-label="Minimum Time to Kill All Monsters: bitmask DP over killed sets: each kill takes ceil of power over the current gain, and the gain grows by one per kill">
      <style>{css}</style>
      <div className="ov2403-title">Minimum Time to Kill All Monsters</div>
      <div className="ov2403-stage">
        <div className="ov2403-s ov2403-s0">
          <svg viewBox="0 0 340 170" className="ov2403-svg" role="presentation"><rect x="110" y="50" width="54" height="40" rx="6" className="ov2403-b"/><text x="137.0" y="75.0" className="ov2403-t">m1</text><rect x="170" y="50" width="54" height="40" rx="6" className="ov2403-b"/><text x="197.0" y="75.0" className="ov2403-t">m2</text><rect x="230" y="50" width="54" height="40" rx="6" className="ov2403-b"/><text x="257.0" y="75.0" className="ov2403-t">m3</text></svg>
          <div className="ov2403-cap">Three monsters with power values; gain starts at 1</div>
        </div>
        <div className="ov2403-s ov2403-s1">
          <svg viewBox="0 0 340 170" className="ov2403-svg" role="presentation"><rect x="110" y="50" width="54" height="40" rx="6" className="ov2403-h"/><text x="137.0" y="75.0" className="ov2403-t">m1</text><text x="170" y="130" className="ov2403-d">gain 1 to 2</text></svg>
          <div className="ov2403-cap">Kill m1 first: days = ceil(power / gain); gain becomes 2</div>
        </div>
        <div className="ov2403-s ov2403-s2">
          <svg viewBox="0 0 340 170" className="ov2403-svg" role="presentation"><rect x="110" y="50" width="54" height="40" rx="6" className="ov2403-h"/><text x="137.0" y="75.0" className="ov2403-t">m1</text><rect x="170" y="50" width="54" height="40" rx="6" className="ov2403-h"/><text x="197.0" y="75.0" className="ov2403-t">m2</text><rect x="230" y="50" width="54" height="40" rx="6" className="ov2403-b"/><text x="257.0" y="75.0" className="ov2403-t">m3</text><text x="170" y="160" className="ov2403-t">min over orders</text></svg>
          <div className="ov2403-cap">Bitmask DP tries every kill order and keeps the least total days</div>
        </div>
      </div>
      <div className="ov2403-goal">Goal: bitmask DP over killed sets: each kill takes ceil of power over the current gain, and the gain grows by one per kill</div>
    </div>
  )
}
