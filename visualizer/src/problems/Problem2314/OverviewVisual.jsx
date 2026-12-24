const css = `
.ov2314{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2314-title{font-size:0.9rem;color:var(--text-dim)}
.ov2314-stage{display:grid}
.ov2314-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2314-svg{width:100%;height:auto;max-height:190px}
.ov2314-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2314-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2314-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2314-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2314-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2314-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2314-f{fill:var(--primary)}
.ov2314-p{transform-box:fill-box;transform-origin:center;animation:ov2314-pulse 1.6s ease-in-out infinite}
.ov2314-m{animation:ov2314-mv 2s ease-in-out infinite}
.ov2314-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2314-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2314-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2314-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2314-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2314-s0{animation-name:ov2314-k0}
@keyframes ov2314-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2314-s1{animation-name:ov2314-k1}
@keyframes ov2314-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2314-s2{animation-name:ov2314-k2}
@media (prefers-reduced-motion: reduce){.ov2314-s{animation:none!important;opacity:0}.ov2314-s2{animation:none!important;opacity:1}.ov2314-m,.ov2314-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2314" role="img" aria-label="The First Day of the Maximum Recorded Degree in Each City: for each city take the highest reading and the earliest day it was recorded">
      <style>{css}</style>
      <div className="ov2314-title">The First Day of the Maximum Recorded Degree in Each City</div>
      <div className="ov2314-stage">
        <div className="ov2314-s ov2314-s0">
          <svg viewBox="0 0 340 170" className="ov2314-svg" role="presentation"><rect x="10" y="50" width="76" height="40" rx="6" className="ov2314-b"/><text x="48.0" y="75.0" className="ov2314-t">O 2 30</text><rect x="92" y="50" width="76" height="40" rx="6" className="ov2314-b"/><text x="130.0" y="75.0" className="ov2314-t">O 5 30</text><rect x="174" y="50" width="76" height="40" rx="6" className="ov2314-b"/><text x="212.0" y="75.0" className="ov2314-t">L 1 22</text><rect x="256" y="50" width="76" height="40" rx="6" className="ov2314-b"/><text x="294.0" y="75.0" className="ov2314-t">L 4 25</text></svg>
          <div className="ov2314-cap">Readings (invented): Oslo day 2 = 30, day 5 = 30; Lima day 1 = 22, day 4 = 25</div>
        </div>
        <div className="ov2314-s ov2314-s1">
          <svg viewBox="0 0 340 170" className="ov2314-svg" role="presentation"><rect x="10" y="50" width="76" height="40" rx="6" className="ov2314-h"/><text x="48.0" y="75.0" className="ov2314-t">O 30</text><rect x="92" y="50" width="76" height="40" rx="6" className="ov2314-h"/><text x="130.0" y="75.0" className="ov2314-t">O 30</text><rect x="174" y="50" width="76" height="40" rx="6" className="ov2314-h"/><text x="212.0" y="75.0" className="ov2314-t">L 25</text><rect x="256" y="50" width="76" height="40" rx="6" className="ov2314-h"/><text x="294.0" y="75.0" className="ov2314-t">L 25</text></svg>
          <div className="ov2314-cap">Group by city and find the maximum reading in each</div>
        </div>
        <div className="ov2314-s ov2314-s2">
          <svg viewBox="0 0 340 170" className="ov2314-svg" role="presentation"><rect x="90" y="100" width="84" height="40" rx="6" className="ov2314-h"/><text x="132.0" y="125.0" className="ov2314-t">Oslo 2</text><rect x="180" y="100" width="84" height="40" rx="6" className="ov2314-h"/><text x="222.0" y="125.0" className="ov2314-t">Lima 4</text></svg>
          <div className="ov2314-cap">Earliest day with that maximum: Oslo day 2, Lima day 4</div>
        </div>
      </div>
      <div className="ov2314-goal">Goal: for each city take the highest reading and the earliest day it was recorded</div>
    </div>
  )
}
