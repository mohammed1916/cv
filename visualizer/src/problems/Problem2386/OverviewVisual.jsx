const css = `
.ov2386{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2386-title{font-size:0.9rem;color:var(--text-dim)}
.ov2386-stage{display:grid}
.ov2386-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2386-svg{width:100%;height:auto;max-height:190px}
.ov2386-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2386-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2386-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2386-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2386-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2386-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2386-f{fill:var(--primary)}
.ov2386-p{transform-box:fill-box;transform-origin:center;animation:ov2386-pulse 1.6s ease-in-out infinite}
.ov2386-m{animation:ov2386-mv 2s ease-in-out infinite}
.ov2386-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2386-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2386-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2386-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2386-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2386-s0{animation-name:ov2386-k0}
@keyframes ov2386-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2386-s1{animation-name:ov2386-k1}
@keyframes ov2386-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2386-s2{animation-name:ov2386-k2}
@media (prefers-reduced-motion: reduce){.ov2386-s{animation:none!important;opacity:0}.ov2386-s2{animation:none!important;opacity:1}.ov2386-m,.ov2386-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2386" role="img" aria-label="Find the K-Sum of an Array: subtract the k-th smallest subset sum of absolute values from the sum of positives, found with a min heap">
      <style>{css}</style>
      <div className="ov2386-title">Find the K-Sum of an Array</div>
      <div className="ov2386-stage">
        <div className="ov2386-s ov2386-s0">
          <svg viewBox="0 0 340 170" className="ov2386-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2386-b"/><text x="127.0" y="75.0" className="ov2386-t">3</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2386-b"/><text x="187.0" y="75.0" className="ov2386-t">5</text><rect x="220" y="50" width="54" height="40" rx="6" className="ov2386-b"/><text x="247.0" y="75.0" className="ov2386-t">-2</text><text x="170" y="130" className="ov2386-d">positive sum 8</text></svg>
          <div className="ov2386-cap">Values 3 5 -2: the sum of positives is 8</div>
        </div>
        <div className="ov2386-s ov2386-s1">
          <svg viewBox="0 0 340 170" className="ov2386-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2386-b"/><text x="85.0" y="75.0" className="ov2386-t">0</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2386-h"/><text x="141.0" y="75.0" className="ov2386-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2386-b"/><text x="197.0" y="75.0" className="ov2386-t">3</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2386-b"/><text x="253.0" y="75.0" className="ov2386-t">5</text><text x="170" y="150" className="ov2386-d">k-th smallest subset</text></svg>
          <div className="ov2386-cap">Min heap walks subset sums of absolute values in increasing order</div>
        </div>
        <div className="ov2386-s ov2386-s2">
          <svg viewBox="0 0 340 170" className="ov2386-svg" role="presentation"><text x="170" y="100" className="ov2386-t">8 minus the sum found</text></svg>
          <div className="ov2386-cap">Answer is 8 minus the k-th smallest subset sum</div>
        </div>
      </div>
      <div className="ov2386-goal">Goal: subtract the k-th smallest subset sum of absolute values from the sum of positives, found with a min heap</div>
    </div>
  )
}
