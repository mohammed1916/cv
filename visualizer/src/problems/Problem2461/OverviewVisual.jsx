const css = `
.ov2461{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2461-title{font-size:0.9rem;color:var(--text-dim)}
.ov2461-stage{display:grid}
.ov2461-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2461-svg{width:100%;height:auto;max-height:190px}
.ov2461-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2461-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2461-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2461-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2461-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2461-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2461-f{fill:var(--primary)}
.ov2461-p{transform-box:fill-box;transform-origin:center;animation:ov2461-pulse 1.6s ease-in-out infinite}
.ov2461-m{animation:ov2461-mv 2s ease-in-out infinite}
.ov2461-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2461-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2461-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2461-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2461-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2461-s0{animation-name:ov2461-k0}
@keyframes ov2461-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2461-s1{animation-name:ov2461-k1}
@keyframes ov2461-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2461-s2{animation-name:ov2461-k2}
@media (prefers-reduced-motion: reduce){.ov2461-s{animation:none!important;opacity:0}.ov2461-s2{animation:none!important;opacity:1}.ov2461-m,.ov2461-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2461" role="img" aria-label="Maximum Sum of Distinct Subarrays With Length K: slide a length-k window and keep its sum only when every value in the window is distinct">
      <style>{css}</style>
      <div className="ov2461-title">Maximum Sum of Distinct Subarrays With Length K</div>
      <div className="ov2461-stage">
        <div className="ov2461-s ov2461-s0">
          <svg viewBox="0 0 340 170" className="ov2461-svg" role="presentation"><rect x="20" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="43.0" y="75.0" className="ov2461-t">1</text><rect x="72" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="95.0" y="75.0" className="ov2461-t">5</text><rect x="124" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="147.0" y="75.0" className="ov2461-t">4</text><rect x="176" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="199.0" y="75.0" className="ov2461-t">2</text><rect x="228" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="251.0" y="75.0" className="ov2461-t">9</text><rect x="280" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="303.0" y="75.0" className="ov2461-t">9</text></svg>
          <div className="ov2461-cap">Window length 3 over values 1 5 4 2 9 9</div>
        </div>
        <div className="ov2461-s ov2461-s1">
          <svg viewBox="0 0 340 170" className="ov2461-svg" role="presentation"><rect x="20" y="50" width="46" height="40" rx="6" className="ov2461-h"/><text x="43.0" y="75.0" className="ov2461-t">1</text><rect x="72" y="50" width="46" height="40" rx="6" className="ov2461-h"/><text x="95.0" y="75.0" className="ov2461-t">5</text><rect x="124" y="50" width="46" height="40" rx="6" className="ov2461-h"/><text x="147.0" y="75.0" className="ov2461-t">4</text><text x="170" y="140" className="ov2461-d">sum 10 kept</text></svg>
          <div className="ov2461-cap">Window 1 5 4 has distinct values, sum 10</div>
        </div>
        <div className="ov2461-s ov2461-s2">
          <svg viewBox="0 0 340 170" className="ov2461-svg" role="presentation"><rect x="20" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="43.0" y="75.0" className="ov2461-t">1</text><rect x="72" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="95.0" y="75.0" className="ov2461-t">5</text><rect x="124" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="147.0" y="75.0" className="ov2461-t">4</text><rect x="176" y="50" width="46" height="40" rx="6" className="ov2461-b"/><text x="199.0" y="75.0" className="ov2461-t">2</text><rect x="228" y="50" width="46" height="40" rx="6" className="ov2461-f"/><text x="251.0" y="75.0" className="ov2461-t">9</text><rect x="280" y="50" width="46" height="40" rx="6" className="ov2461-f"/><text x="303.0" y="75.0" className="ov2461-t">9</text><text x="170" y="160" className="ov2461-t">answer 10</text></svg>
          <div className="ov2461-cap">Window 9 9 has a repeat and is skipped; best is 10</div>
        </div>
      </div>
      <div className="ov2461-goal">Goal: slide a length-k window and keep its sum only when every value in the window is distinct</div>
    </div>
  )
}
