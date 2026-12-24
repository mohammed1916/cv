const css = `
.ov2444{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2444-title{font-size:0.9rem;color:var(--text-dim)}
.ov2444-stage{display:grid}
.ov2444-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2444-svg{width:100%;height:auto;max-height:190px}
.ov2444-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2444-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2444-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2444-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2444-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2444-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2444-f{fill:var(--primary)}
.ov2444-p{transform-box:fill-box;transform-origin:center;animation:ov2444-pulse 1.6s ease-in-out infinite}
.ov2444-m{animation:ov2444-mv 2s ease-in-out infinite}
.ov2444-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2444-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2444-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2444-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2444-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2444-s0{animation-name:ov2444-k0}
@keyframes ov2444-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2444-s1{animation-name:ov2444-k1}
@keyframes ov2444-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2444-s2{animation-name:ov2444-k2}
@media (prefers-reduced-motion: reduce){.ov2444-s{animation:none!important;opacity:0}.ov2444-s2{animation:none!important;opacity:1}.ov2444-m,.ov2444-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2444" role="img" aria-label="Count Subarrays With Fixed Bounds: count subarrays whose minimum is minK and maximum is maxK by tracking the latest positions of those values and of out-of-range values">
      <style>{css}</style>
      <div className="ov2444-title">Count Subarrays With Fixed Bounds</div>
      <div className="ov2444-stage">
        <div className="ov2444-s ov2444-s0">
          <svg viewBox="0 0 340 170" className="ov2444-svg" role="presentation"><rect x="20" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="43.0" y="75.0" className="ov2444-t">1</text><rect x="72" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="95.0" y="75.0" className="ov2444-t">3</text><rect x="124" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="147.0" y="75.0" className="ov2444-t">5</text><rect x="176" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="199.0" y="75.0" className="ov2444-t">2</text><rect x="228" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="251.0" y="75.0" className="ov2444-t">7</text><rect x="280" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="303.0" y="75.0" className="ov2444-t">5</text></svg>
          <div className="ov2444-cap">Array 1 3 5 2 7 5 with minK 1 and maxK 5</div>
        </div>
        <div className="ov2444-s ov2444-s1">
          <svg viewBox="0 0 340 170" className="ov2444-svg" role="presentation"><rect x="20" y="50" width="46" height="40" rx="6" className="ov2444-h"/><text x="43.0" y="75.0" className="ov2444-t">1</text><rect x="72" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="95.0" y="75.0" className="ov2444-t">3</text><rect x="124" y="50" width="46" height="40" rx="6" className="ov2444-h"/><text x="147.0" y="75.0" className="ov2444-t">5</text><rect x="176" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="199.0" y="75.0" className="ov2444-t">2</text><rect x="228" y="50" width="46" height="40" rx="6" className="ov2444-f"/><text x="251.0" y="75.0" className="ov2444-t">7</text><rect x="280" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="303.0" y="75.0" className="ov2444-t">5</text><text x="170" y="140" className="ov2444-d">out-of-range resets the window</text></svg>
          <div className="ov2444-cap">Last minK at index 0; last maxK at index 2; index 4 is out of range</div>
        </div>
        <div className="ov2444-s ov2444-s2">
          <svg viewBox="0 0 340 170" className="ov2444-svg" role="presentation"><rect x="20" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="43.0" y="75.0" className="ov2444-t">1</text><rect x="72" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="95.0" y="75.0" className="ov2444-t">3</text><rect x="124" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="147.0" y="75.0" className="ov2444-t">5</text><rect x="176" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="199.0" y="75.0" className="ov2444-t">2</text><rect x="228" y="50" width="46" height="40" rx="6" className="ov2444-f"/><text x="251.0" y="75.0" className="ov2444-t">7</text><rect x="280" y="50" width="46" height="40" rx="6" className="ov2444-b"/><text x="303.0" y="75.0" className="ov2444-t">5</text><text x="170" y="160" className="ov2444-t">count the valid subarrays</text></svg>
          <div className="ov2444-cap">Valid subarrays ending at each index sum to the answer</div>
        </div>
      </div>
      <div className="ov2444-goal">Goal: count subarrays whose minimum is minK and maximum is maxK by tracking the latest positions of those values and of out-of-range values</div>
    </div>
  )
}
