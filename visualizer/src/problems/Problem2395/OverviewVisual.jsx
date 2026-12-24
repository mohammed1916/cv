const css = `
.ov2395{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2395-title{font-size:0.9rem;color:var(--text-dim)}
.ov2395-stage{display:grid}
.ov2395-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2395-svg{width:100%;height:auto;max-height:190px}
.ov2395-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2395-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2395-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2395-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2395-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2395-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2395-f{fill:var(--primary)}
.ov2395-p{transform-box:fill-box;transform-origin:center;animation:ov2395-pulse 1.6s ease-in-out infinite}
.ov2395-m{animation:ov2395-mv 2s ease-in-out infinite}
.ov2395-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2395-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2395-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2395-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2395-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2395-s0{animation-name:ov2395-k0}
@keyframes ov2395-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2395-s1{animation-name:ov2395-k1}
@keyframes ov2395-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2395-s2{animation-name:ov2395-k2}
@media (prefers-reduced-motion: reduce){.ov2395-s{animation:none!important;opacity:0}.ov2395-s2{animation:none!important;opacity:1}.ov2395-m,.ov2395-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2395" role="img" aria-label="Find Subarrays With Equal Sum: compute each length-two sum and check whether any two different windows share one">
      <style>{css}</style>
      <div className="ov2395-title">Find Subarrays With Equal Sum</div>
      <div className="ov2395-stage">
        <div className="ov2395-s ov2395-s0">
          <svg viewBox="0 0 340 170" className="ov2395-svg" role="presentation"><rect x="100" y="50" width="50" height="40" rx="6" className="ov2395-b"/><text x="125.0" y="75.0" className="ov2395-t">4</text><rect x="156" y="50" width="50" height="40" rx="6" className="ov2395-b"/><text x="181.0" y="75.0" className="ov2395-t">2</text><rect x="212" y="50" width="50" height="40" rx="6" className="ov2395-b"/><text x="237.0" y="75.0" className="ov2395-t">4</text></svg>
          <div className="ov2395-cap">Array 4 2 4: length-two windows at 0 and 1</div>
        </div>
        <div className="ov2395-s ov2395-s1">
          <svg viewBox="0 0 340 170" className="ov2395-svg" role="presentation"><rect x="110" y="50" width="64" height="40" rx="6" className="ov2395-h"/><text x="142.0" y="75.0" className="ov2395-t">6</text><text x="142.0" y="106" className="ov2395-d">window 0</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2395-h"/><text x="212.0" y="75.0" className="ov2395-t">6</text><text x="212.0" y="106" className="ov2395-d">window 1</text></svg>
          <div className="ov2395-cap">Window sums: 4 plus 2 is 6, and 2 plus 4 is 6</div>
        </div>
        <div className="ov2395-s ov2395-s2">
          <svg viewBox="0 0 340 170" className="ov2395-svg" role="presentation"><rect x="110" y="100" width="64" height="40" rx="6" className="ov2395-a"/><text x="142.0" y="125.0" className="ov2395-t">6</text><rect x="180" y="100" width="64" height="40" rx="6" className="ov2395-a"/><text x="212.0" y="125.0" className="ov2395-t">6</text><text x="170" y="160" className="ov2395-t">answer true</text></svg>
          <div className="ov2395-cap">Two different windows share sum 6, so the answer is true</div>
        </div>
      </div>
      <div className="ov2395-goal">Goal: compute each length-two sum and check whether any two different windows share one</div>
    </div>
  )
}
