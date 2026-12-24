const css = `
.ov2394{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2394-title{font-size:0.9rem;color:var(--text-dim)}
.ov2394-stage{display:grid}
.ov2394-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2394-svg{width:100%;height:auto;max-height:190px}
.ov2394-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2394-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2394-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2394-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2394-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2394-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2394-f{fill:var(--primary)}
.ov2394-p{transform-box:fill-box;transform-origin:center;animation:ov2394-pulse 1.6s ease-in-out infinite}
.ov2394-m{animation:ov2394-mv 2s ease-in-out infinite}
.ov2394-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2394-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2394-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2394-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2394-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2394-s0{animation-name:ov2394-k0}
@keyframes ov2394-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2394-s1{animation-name:ov2394-k1}
@keyframes ov2394-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2394-s2{animation-name:ov2394-k2}
@media (prefers-reduced-motion: reduce){.ov2394-s{animation:none!important;opacity:0}.ov2394-s2{animation:none!important;opacity:1}.ov2394-m,.ov2394-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2394" role="img" aria-label="Employees With Deductions: round each session up to whole minutes, total each employee, and keep those below the required minutes">
      <style>{css}</style>
      <div className="ov2394-title">Employees With Deductions</div>
      <div className="ov2394-stage">
        <div className="ov2394-s ov2394-s0">
          <svg viewBox="0 0 340 170" className="ov2394-svg" role="presentation"><rect x="110" y="50" width="94" height="40" rx="6" className="ov2394-b"/><text x="157.0" y="75.0" className="ov2394-t">Ann</text><text x="157.0" y="106" className="ov2394-d">25.1 + 30</text><rect x="210" y="50" width="94" height="40" rx="6" className="ov2394-b"/><text x="257.0" y="75.0" className="ov2394-t">Bo</text><text x="257.0" y="106" className="ov2394-d">40</text></svg>
          <div className="ov2394-cap">Sessions (invented): Ann 25.1, 30.0 minutes; Bo 40 minutes</div>
        </div>
        <div className="ov2394-s ov2394-s1">
          <svg viewBox="0 0 340 170" className="ov2394-svg" role="presentation"><rect x="110" y="50" width="94" height="40" rx="6" className="ov2394-h"/><text x="157.0" y="75.0" className="ov2394-t">56</text><rect x="210" y="50" width="94" height="40" rx="6" className="ov2394-h"/><text x="257.0" y="75.0" className="ov2394-t">40</text></svg>
          <div className="ov2394-cap">Round up each session: 26 + 30 = 56 for Ann, 40 for Bo</div>
        </div>
        <div className="ov2394-s ov2394-s2">
          <svg viewBox="0 0 340 170" className="ov2394-svg" role="presentation"><rect x="150" y="110" width="94" height="40" rx="6" className="ov2394-a"/><text x="197.0" y="135.0" className="ov2394-t">Bo</text><text x="170" y="160" className="ov2394-t">result Bo</text></svg>
          <div className="ov2394-cap">Required 50 minutes: Bo is below, so Bo has a deduction</div>
        </div>
      </div>
      <div className="ov2394-goal">Goal: round each session up to whole minutes, total each employee, and keep those below the required minutes</div>
    </div>
  )
}
