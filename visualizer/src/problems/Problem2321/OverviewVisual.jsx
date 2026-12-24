const css = `
.ov2321{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2321-title{font-size:0.9rem;color:var(--text-dim)}
.ov2321-stage{display:grid}
.ov2321-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2321-svg{width:100%;height:auto;max-height:190px}
.ov2321-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2321-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2321-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2321-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2321-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2321-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2321-f{fill:var(--primary)}
.ov2321-p{transform-box:fill-box;transform-origin:center;animation:ov2321-pulse 1.6s ease-in-out infinite}
.ov2321-m{animation:ov2321-mv 2s ease-in-out infinite}
.ov2321-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2321-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2321-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2321-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2321-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2321-s0{animation-name:ov2321-k0}
@keyframes ov2321-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2321-s1{animation-name:ov2321-k1}
@keyframes ov2321-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2321-s2{animation-name:ov2321-k2}
@media (prefers-reduced-motion: reduce){.ov2321-s{animation:none!important;opacity:0}.ov2321-s2{animation:none!important;opacity:1}.ov2321-m,.ov2321-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2321" role="img" aria-label="Maximum Score Of Spliced Array: swap one interval of the first array with the second; the gain is the best subarray of element differences, found by Kadane">
      <style>{css}</style>
      <div className="ov2321-title">Maximum Score Of Spliced Array</div>
      <div className="ov2321-stage">
        <div className="ov2321-s ov2321-s0">
          <svg viewBox="0 0 340 170" className="ov2321-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2321-b"/><text x="87.0" y="75.0" className="ov2321-t">3</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2321-b"/><text x="147.0" y="75.0" className="ov2321-t">-3</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2321-b"/><text x="207.0" y="75.0" className="ov2321-t">4</text></svg>
          <div className="ov2321-cap">Two arrays A = 4 2 6 and B = 1 5 2: the differences are 3, -3, 4</div>
        </div>
        <div className="ov2321-s ov2321-s1">
          <svg viewBox="0 0 340 170" className="ov2321-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2321-h"/><text x="87.0" y="75.0" className="ov2321-t">3</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2321-b"/><text x="147.0" y="75.0" className="ov2321-t">-3</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2321-h"/><text x="207.0" y="75.0" className="ov2321-t">4</text></svg>
          <div className="ov2321-cap">Kadane runs over differences: 3, then 3 plus -3, then the 4 on its own</div>
        </div>
        <div className="ov2321-s ov2321-s2">
          <svg viewBox="0 0 340 170" className="ov2321-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2321-b"/><text x="87.0" y="75.0" className="ov2321-t">3</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2321-b"/><text x="147.0" y="75.0" className="ov2321-t">-3</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2321-a"/><text x="207.0" y="75.0" className="ov2321-t">4</text><text x="170" y="130" className="ov2321-t">splice swaps that interval</text></svg>
          <div className="ov2321-cap">Best interval is the 4 alone or 3 then -3 then 4 (sum 4 here)</div>
        </div>
      </div>
      <div className="ov2321-goal">Goal: swap one interval of the first array with the second; the gain is the best subarray of element differences, found by Kadane</div>
    </div>
  )
}
