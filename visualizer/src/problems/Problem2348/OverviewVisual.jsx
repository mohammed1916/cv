const css = `
.ov2348{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2348-title{font-size:0.9rem;color:var(--text-dim)}
.ov2348-stage{display:grid}
.ov2348-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2348-svg{width:100%;height:auto;max-height:190px}
.ov2348-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2348-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2348-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2348-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2348-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2348-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2348-f{fill:var(--primary)}
.ov2348-p{transform-box:fill-box;transform-origin:center;animation:ov2348-pulse 1.6s ease-in-out infinite}
.ov2348-m{animation:ov2348-mv 2s ease-in-out infinite}
.ov2348-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2348-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2348-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2348-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2348-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2348-s0{animation-name:ov2348-k0}
@keyframes ov2348-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2348-s1{animation-name:ov2348-k1}
@keyframes ov2348-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2348-s2{animation-name:ov2348-k2}
@media (prefers-reduced-motion: reduce){.ov2348-s{animation:none!important;opacity:0}.ov2348-s2{animation:none!important;opacity:1}.ov2348-m,.ov2348-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2348" role="img" aria-label="Number of Zero-Filled Subarrays: every run of zeros of length L contributes L times (L plus 1) over 2 subarrays, so count each run">
      <style>{css}</style>
      <div className="ov2348-title">Number of Zero-Filled Subarrays</div>
      <div className="ov2348-stage">
        <div className="ov2348-s ov2348-s0">
          <svg viewBox="0 0 340 170" className="ov2348-svg" role="presentation"><rect x="20" y="50" width="42" height="40" rx="6" className="ov2348-b"/><text x="41.0" y="75.0" className="ov2348-t">0</text><rect x="68" y="50" width="42" height="40" rx="6" className="ov2348-b"/><text x="89.0" y="75.0" className="ov2348-t">0</text><rect x="116" y="50" width="42" height="40" rx="6" className="ov2348-b"/><text x="137.0" y="75.0" className="ov2348-t">1</text><rect x="164" y="50" width="42" height="40" rx="6" className="ov2348-b"/><text x="185.0" y="75.0" className="ov2348-t">0</text><rect x="212" y="50" width="42" height="40" rx="6" className="ov2348-b"/><text x="233.0" y="75.0" className="ov2348-t">0</text><rect x="260" y="50" width="42" height="40" rx="6" className="ov2348-b"/><text x="281.0" y="75.0" className="ov2348-t">0</text></svg>
          <div className="ov2348-cap">Array 0 0 1 0 0 0: a run of two zeros then a run of three</div>
        </div>
        <div className="ov2348-s ov2348-s1">
          <svg viewBox="0 0 340 170" className="ov2348-svg" role="presentation"><rect x="20" y="50" width="42" height="40" rx="6" className="ov2348-h"/><text x="41.0" y="75.0" className="ov2348-t">0</text><rect x="68" y="50" width="42" height="40" rx="6" className="ov2348-h"/><text x="89.0" y="75.0" className="ov2348-t">0</text><text x="170" y="130" className="ov2348-d">2 times 3 over 2 = 3</text></svg>
          <div className="ov2348-cap">Run of 2 zeros: subarrays [0], [0], [0,0] = 3</div>
        </div>
        <div className="ov2348-s ov2348-s2">
          <svg viewBox="0 0 340 170" className="ov2348-svg" role="presentation"><rect x="165" y="50" width="42" height="40" rx="6" className="ov2348-h"/><text x="186.0" y="75.0" className="ov2348-t">0</text><rect x="213" y="50" width="42" height="40" rx="6" className="ov2348-h"/><text x="234.0" y="75.0" className="ov2348-t">0</text><rect x="261" y="50" width="42" height="40" rx="6" className="ov2348-h"/><text x="282.0" y="75.0" className="ov2348-t">0</text><text x="170" y="150" className="ov2348-t">total 3 + 6 = 9</text></svg>
          <div className="ov2348-cap">Run of 3 zeros: 6 more; total 9</div>
        </div>
      </div>
      <div className="ov2348-goal">Goal: every run of zeros of length L contributes L times (L plus 1) over 2 subarrays, so count each run</div>
    </div>
  )
}
