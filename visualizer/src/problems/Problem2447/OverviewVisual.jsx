const css = `
.ov2447{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2447-title{font-size:0.9rem;color:var(--text-dim)}
.ov2447-stage{display:grid}
.ov2447-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2447-svg{width:100%;height:auto;max-height:190px}
.ov2447-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2447-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2447-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2447-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2447-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2447-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2447-f{fill:var(--primary)}
.ov2447-p{transform-box:fill-box;transform-origin:center;animation:ov2447-pulse 1.6s ease-in-out infinite}
.ov2447-m{animation:ov2447-mv 2s ease-in-out infinite}
.ov2447-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2447-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2447-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2447-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2447-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2447-s0{animation-name:ov2447-k0}
@keyframes ov2447-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2447-s1{animation-name:ov2447-k1}
@keyframes ov2447-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2447-s2{animation-name:ov2447-k2}
@media (prefers-reduced-motion: reduce){.ov2447-s{animation:none!important;opacity:0}.ov2447-s2{animation:none!important;opacity:1}.ov2447-m,.ov2447-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2447" role="img" aria-label="Number of Subarrays With GCD Equal to K: count subarrays whose greatest common divisor is exactly k by extending each start while the gcd stays a multiple of k">
      <style>{css}</style>
      <div className="ov2447-title">Number of Subarrays With GCD Equal to K</div>
      <div className="ov2447-stage">
        <div className="ov2447-s ov2447-s0">
          <svg viewBox="0 0 340 170" className="ov2447-svg" role="presentation"><rect x="80" y="50" width="50" height="40" rx="6" className="ov2447-b"/><text x="105.0" y="75.0" className="ov2447-t">6</text><rect x="136" y="50" width="50" height="40" rx="6" className="ov2447-b"/><text x="161.0" y="75.0" className="ov2447-t">4</text><rect x="192" y="50" width="50" height="40" rx="6" className="ov2447-b"/><text x="217.0" y="75.0" className="ov2447-t">8</text><rect x="248" y="50" width="50" height="40" rx="6" className="ov2447-b"/><text x="273.0" y="75.0" className="ov2447-t">2</text></svg>
          <div className="ov2447-cap">Array 6 4 8 2 with k = 2</div>
        </div>
        <div className="ov2447-s ov2447-s1">
          <svg viewBox="0 0 340 170" className="ov2447-svg" role="presentation"><rect x="80" y="50" width="50" height="40" rx="6" className="ov2447-h"/><text x="105.0" y="75.0" className="ov2447-t">6</text><rect x="136" y="50" width="50" height="40" rx="6" className="ov2447-b"/><text x="161.0" y="75.0" className="ov2447-t">4</text><rect x="192" y="50" width="50" height="40" rx="6" className="ov2447-b"/><text x="217.0" y="75.0" className="ov2447-t">8</text><rect x="248" y="50" width="50" height="40" rx="6" className="ov2447-h"/><text x="273.0" y="75.0" className="ov2447-t">2</text><text x="170" y="140" className="ov2447-d">gcd equals 2</text></svg>
          <div className="ov2447-cap">Subarrays starting at 6: gcd 6, 2, 2, 2; the 2 at index 3 counts</div>
        </div>
        <div className="ov2447-s ov2447-s2">
          <svg viewBox="0 0 340 170" className="ov2447-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2447-a"/><text x="177.0" y="135.0" className="ov2447-t">3</text><text x="170" y="160" className="ov2447-t">answer 3</text></svg>
          <div className="ov2447-cap">Total count of subarrays with gcd exactly 2</div>
        </div>
      </div>
      <div className="ov2447-goal">Goal: count subarrays whose greatest common divisor is exactly k by extending each start while the gcd stays a multiple of k</div>
    </div>
  )
}
