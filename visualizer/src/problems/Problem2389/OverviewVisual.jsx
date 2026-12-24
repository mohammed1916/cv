const css = `
.ov2389{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2389-title{font-size:0.9rem;color:var(--text-dim)}
.ov2389-stage{display:grid}
.ov2389-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2389-svg{width:100%;height:auto;max-height:190px}
.ov2389-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2389-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2389-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2389-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2389-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2389-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2389-f{fill:var(--primary)}
.ov2389-p{transform-box:fill-box;transform-origin:center;animation:ov2389-pulse 1.6s ease-in-out infinite}
.ov2389-m{animation:ov2389-mv 2s ease-in-out infinite}
.ov2389-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2389-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2389-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2389-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2389-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2389-s0{animation-name:ov2389-k0}
@keyframes ov2389-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2389-s1{animation-name:ov2389-k1}
@keyframes ov2389-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2389-s2{animation-name:ov2389-k2}
@media (prefers-reduced-motion: reduce){.ov2389-s{animation:none!important;opacity:0}.ov2389-s2{animation:none!important;opacity:1}.ov2389-m,.ov2389-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2389" role="img" aria-label="Longest Subsequence With Limited Sum: sort the numbers, build prefix sums, and binary search the longest prefix whose sum stays within each limit">
      <style>{css}</style>
      <div className="ov2389-title">Longest Subsequence With Limited Sum</div>
      <div className="ov2389-stage">
        <div className="ov2389-s ov2389-s0">
          <svg viewBox="0 0 340 170" className="ov2389-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2389-b"/><text x="85.0" y="75.0" className="ov2389-t">1</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2389-b"/><text x="141.0" y="75.0" className="ov2389-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2389-b"/><text x="197.0" y="75.0" className="ov2389-t">4</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2389-b"/><text x="253.0" y="75.0" className="ov2389-t">5</text><rect x="60" y="100" width="50" height="40" rx="6" className="ov2389-d"/><text x="85.0" y="125.0" className="ov2389-t">1</text><rect x="116" y="100" width="50" height="40" rx="6" className="ov2389-d"/><text x="141.0" y="125.0" className="ov2389-t">3</text><rect x="172" y="100" width="50" height="40" rx="6" className="ov2389-d"/><text x="197.0" y="125.0" className="ov2389-t">7</text><rect x="228" y="100" width="50" height="40" rx="6" className="ov2389-d"/><text x="253.0" y="125.0" className="ov2389-t">12</text></svg>
          <div className="ov2389-cap">Sorted numbers 1 2 4 5, prefix sums 1 3 7 12</div>
        </div>
        <div className="ov2389-s ov2389-s1">
          <svg viewBox="0 0 340 170" className="ov2389-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2389-h"/><text x="85.0" y="75.0" className="ov2389-t">1</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2389-h"/><text x="141.0" y="75.0" className="ov2389-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2389-h"/><text x="197.0" y="75.0" className="ov2389-t">4</text><text x="170" y="150" className="ov2389-t">answer 3</text></svg>
          <div className="ov2389-cap">Limit 7: binary search finds the largest prefix sum at most 7, which is 3 numbers</div>
        </div>
        <div className="ov2389-s ov2389-s2">
          <svg viewBox="0 0 340 170" className="ov2389-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2389-h"/><text x="85.0" y="75.0" className="ov2389-t">1</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2389-h"/><text x="141.0" y="75.0" className="ov2389-t">2</text><text x="170" y="150" className="ov2389-t">answer 2</text></svg>
          <div className="ov2389-cap">Limit 3: prefix sum 3 covers two numbers</div>
        </div>
      </div>
      <div className="ov2389-goal">Goal: sort the numbers, build prefix sums, and binary search the longest prefix whose sum stays within each limit</div>
    </div>
  )
}
