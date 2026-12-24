const css = `
.ov2393{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2393-title{font-size:0.9rem;color:var(--text-dim)}
.ov2393-stage{display:grid}
.ov2393-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2393-svg{width:100%;height:auto;max-height:190px}
.ov2393-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2393-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2393-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2393-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2393-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2393-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2393-f{fill:var(--primary)}
.ov2393-p{transform-box:fill-box;transform-origin:center;animation:ov2393-pulse 1.6s ease-in-out infinite}
.ov2393-m{animation:ov2393-mv 2s ease-in-out infinite}
.ov2393-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2393-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2393-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2393-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2393-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2393-s0{animation-name:ov2393-k0}
@keyframes ov2393-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2393-s1{animation-name:ov2393-k1}
@keyframes ov2393-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2393-s2{animation-name:ov2393-k2}
@media (prefers-reduced-motion: reduce){.ov2393-s{animation:none!important;opacity:0}.ov2393-s2{animation:none!important;opacity:1}.ov2393-m,.ov2393-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2393" role="img" aria-label="Count Strictly Increasing Subarrays: each strictly increasing run of length L contributes L times (L plus 1) over 2 subarrays">
      <style>{css}</style>
      <div className="ov2393-title">Count Strictly Increasing Subarrays</div>
      <div className="ov2393-stage">
        <div className="ov2393-s ov2393-s0">
          <svg viewBox="0 0 340 170" className="ov2393-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2393-b"/><text x="45.0" y="75.0" className="ov2393-t">1</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2393-b"/><text x="101.0" y="75.0" className="ov2393-t">3</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2393-b"/><text x="157.0" y="75.0" className="ov2393-t">5</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2393-b"/><text x="213.0" y="75.0" className="ov2393-t">4</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2393-b"/><text x="269.0" y="75.0" className="ov2393-t">6</text></svg>
          <div className="ov2393-cap">Array 1 3 5 4 6: the run 1 3 5 is increasing, then 4 breaks it</div>
        </div>
        <div className="ov2393-s ov2393-s1">
          <svg viewBox="0 0 340 170" className="ov2393-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2393-h"/><text x="45.0" y="75.0" className="ov2393-t">1</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2393-h"/><text x="101.0" y="75.0" className="ov2393-t">3</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2393-h"/><text x="157.0" y="75.0" className="ov2393-t">5</text><text x="170" y="130" className="ov2393-d">3 times 4 over 2 = 6</text></svg>
          <div className="ov2393-cap">Run of 3 (1 3 5) gives 6 subarrays</div>
        </div>
        <div className="ov2393-s ov2393-s2">
          <svg viewBox="0 0 340 170" className="ov2393-svg" role="presentation"><rect x="180" y="50" width="50" height="40" rx="6" className="ov2393-h"/><text x="205.0" y="75.0" className="ov2393-t">4</text><rect x="236" y="50" width="50" height="40" rx="6" className="ov2393-h"/><text x="261.0" y="75.0" className="ov2393-t">6</text><text x="170" y="160" className="ov2393-t">total 9</text></svg>
          <div className="ov2393-cap">Run 4 6 adds 3 more: total 9 (singles included)</div>
        </div>
      </div>
      <div className="ov2393-goal">Goal: each strictly increasing run of length L contributes L times (L plus 1) over 2 subarrays</div>
    </div>
  )
}
