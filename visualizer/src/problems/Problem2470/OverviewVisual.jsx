const css = `
.ov2470{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2470-title{font-size:0.9rem;color:var(--text-dim)}
.ov2470-stage{display:grid}
.ov2470-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2470-svg{width:100%;height:auto;max-height:190px}
.ov2470-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2470-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2470-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2470-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2470-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2470-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2470-f{fill:var(--primary)}
.ov2470-p{transform-box:fill-box;transform-origin:center;animation:ov2470-pulse 1.6s ease-in-out infinite}
.ov2470-m{animation:ov2470-mv 2s ease-in-out infinite}
.ov2470-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2470-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2470-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2470-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2470-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2470-s0{animation-name:ov2470-k0}
@keyframes ov2470-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2470-s1{animation-name:ov2470-k1}
@keyframes ov2470-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2470-s2{animation-name:ov2470-k2}
@media (prefers-reduced-motion: reduce){.ov2470-s{animation:none!important;opacity:0}.ov2470-s2{animation:none!important;opacity:1}.ov2470-m,.ov2470-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2470" role="img" aria-label="Number of Subarrays With LCM Equal to K: count subarrays whose least common multiple is exactly k by growing each start while the lcm divides k">
      <style>{css}</style>
      <div className="ov2470-title">Number of Subarrays With LCM Equal to K</div>
      <div className="ov2470-stage">
        <div className="ov2470-s ov2470-s0">
          <svg viewBox="0 0 340 170" className="ov2470-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2470-b"/><text x="65.0" y="75.0" className="ov2470-t">3</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2470-b"/><text x="121.0" y="75.0" className="ov2470-t">6</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2470-b"/><text x="177.0" y="75.0" className="ov2470-t">2</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2470-b"/><text x="233.0" y="75.0" className="ov2470-t">7</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2470-b"/><text x="289.0" y="75.0" className="ov2470-t">1</text></svg>
          <div className="ov2470-cap">Array 3 6 2 7 1 with k = 6</div>
        </div>
        <div className="ov2470-s ov2470-s1">
          <svg viewBox="0 0 340 170" className="ov2470-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2470-h"/><text x="65.0" y="75.0" className="ov2470-t">3</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2470-h"/><text x="121.0" y="75.0" className="ov2470-t">6</text><text x="170" y="140" className="ov2470-d">lcm 6 counted</text></svg>
          <div className="ov2470-cap">Starting at 3: lcm 3, then 6, which equals k: counted</div>
        </div>
        <div className="ov2470-s ov2470-s2">
          <svg viewBox="0 0 340 170" className="ov2470-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2470-h"/><text x="65.0" y="75.0" className="ov2470-t">3</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2470-h"/><text x="121.0" y="75.0" className="ov2470-t">6</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2470-h"/><text x="177.0" y="75.0" className="ov2470-t">2</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2470-f"/><text x="233.0" y="75.0" className="ov2470-t">7</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2470-f"/><text x="289.0" y="75.0" className="ov2470-t">1</text><text x="170" y="160" className="ov2470-t">answer counted</text></svg>
          <div className="ov2470-cap">Stop when the lcm passes k (7 breaks it); total valid subarrays counted</div>
        </div>
      </div>
      <div className="ov2470-goal">Goal: count subarrays whose least common multiple is exactly k by growing each start while the lcm divides k</div>
    </div>
  )
}
