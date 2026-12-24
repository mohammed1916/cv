const css = `
.ov2436{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2436-title{font-size:0.9rem;color:var(--text-dim)}
.ov2436-stage{display:grid}
.ov2436-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2436-svg{width:100%;height:auto;max-height:190px}
.ov2436-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2436-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2436-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2436-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2436-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2436-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2436-f{fill:var(--primary)}
.ov2436-p{transform-box:fill-box;transform-origin:center;animation:ov2436-pulse 1.6s ease-in-out infinite}
.ov2436-m{animation:ov2436-mv 2s ease-in-out infinite}
.ov2436-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2436-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2436-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2436-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2436-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2436-s0{animation-name:ov2436-k0}
@keyframes ov2436-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2436-s1{animation-name:ov2436-k1}
@keyframes ov2436-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2436-s2{animation-name:ov2436-k2}
@media (prefers-reduced-motion: reduce){.ov2436-s{animation:none!important;opacity:0}.ov2436-s2{animation:none!important;opacity:1}.ov2436-m,.ov2436-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2436" role="img" aria-label="Minimum Split Into Subarrays With GCD Greater Than One: grow each subarray while its running gcd stays above one; cut a new subarray the moment the gcd falls to one">
      <style>{css}</style>
      <div className="ov2436-title">Minimum Split Into Subarrays With GCD Greater Than One</div>
      <div className="ov2436-stage">
        <div className="ov2436-s ov2436-s0">
          <svg viewBox="0 0 340 170" className="ov2436-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2436-b"/><text x="85.0" y="75.0" className="ov2436-t">6</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2436-b"/><text x="141.0" y="75.0" className="ov2436-t">10</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2436-b"/><text x="197.0" y="75.0" className="ov2436-t">3</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2436-b"/><text x="253.0" y="75.0" className="ov2436-t">7</text></svg>
          <div className="ov2436-cap">Values 6 10 3 7: running gcd starts with 6</div>
        </div>
        <div className="ov2436-s ov2436-s1">
          <svg viewBox="0 0 340 170" className="ov2436-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2436-h"/><text x="85.0" y="75.0" className="ov2436-t">6</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2436-h"/><text x="141.0" y="75.0" className="ov2436-t">10</text><rect x="170" y="50" width="50" height="40" rx="6" className="ov2436-b"/><text x="195.0" y="75.0" className="ov2436-t">3</text><rect x="226" y="50" width="50" height="40" rx="6" className="ov2436-b"/><text x="251.0" y="75.0" className="ov2436-t">7</text><text x="170" y="140" className="ov2436-d">cut</text></svg>
          <div className="ov2436-cap">6 and 10 have gcd 2; adding 3 drops it to 1, so cut before 3</div>
        </div>
        <div className="ov2436-s ov2436-s2">
          <svg viewBox="0 0 340 170" className="ov2436-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2436-h"/><text x="85.0" y="75.0" className="ov2436-t">6</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2436-h"/><text x="141.0" y="75.0" className="ov2436-t">10</text><rect x="170" y="50" width="50" height="40" rx="6" className="ov2436-h"/><text x="195.0" y="75.0" className="ov2436-t">3</text><rect x="226" y="50" width="50" height="40" rx="6" className="ov2436-h"/><text x="251.0" y="75.0" className="ov2436-t">7</text><text x="170" y="160" className="ov2436-t">answer 2</text></svg>
          <div className="ov2436-cap">3 and 7 have gcd 1 too, so each cut gives 2 subarrays</div>
        </div>
      </div>
      <div className="ov2436-goal">Goal: grow each subarray while its running gcd stays above one; cut a new subarray the moment the gcd falls to one</div>
    </div>
  )
}
