const css = `
.ov2432{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2432-title{font-size:0.9rem;color:var(--text-dim)}
.ov2432-stage{display:grid}
.ov2432-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2432-svg{width:100%;height:auto;max-height:190px}
.ov2432-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2432-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2432-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2432-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2432-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2432-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2432-f{fill:var(--primary)}
.ov2432-p{transform-box:fill-box;transform-origin:center;animation:ov2432-pulse 1.6s ease-in-out infinite}
.ov2432-m{animation:ov2432-mv 2s ease-in-out infinite}
.ov2432-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2432-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2432-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2432-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2432-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2432-s0{animation-name:ov2432-k0}
@keyframes ov2432-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2432-s1{animation-name:ov2432-k1}
@keyframes ov2432-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2432-s2{animation-name:ov2432-k2}
@media (prefers-reduced-motion: reduce){.ov2432-s{animation:none!important;opacity:0}.ov2432-s2{animation:none!important;opacity:1}.ov2432-m,.ov2432-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2432" role="img" aria-label="The Employee That Worked on the Longest Task: each task starts when the previous one ends, so durations come from consecutive leave times; one pass keeps the best employee">
      <style>{css}</style>
      <div className="ov2432-title">The Employee That Worked on the Longest Task</div>
      <div className="ov2432-stage">
        <div className="ov2432-s ov2432-s0">
          <svg viewBox="0 0 340 170" className="ov2432-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2432-b"/><text x="112.0" y="75.0" className="ov2432-t">e1 4</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2432-b"/><text x="182.0" y="75.0" className="ov2432-t">e2 8</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2432-b"/><text x="252.0" y="75.0" className="ov2432-t">e3 9</text></svg>
          <div className="ov2432-cap">Logs (employee, leave time): 1 at 4, 2 at 8, 3 at 9</div>
        </div>
        <div className="ov2432-s ov2432-s1">
          <svg viewBox="0 0 340 170" className="ov2432-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2432-h"/><text x="112.0" y="75.0" className="ov2432-t">e1 4</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2432-h"/><text x="182.0" y="75.0" className="ov2432-t">e2 4</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2432-b"/><text x="252.0" y="75.0" className="ov2432-t">e3 1</text></svg>
          <div className="ov2432-cap">Durations: e1 4, e2 4 (8 minus 4), e3 1</div>
        </div>
        <div className="ov2432-s ov2432-s2">
          <svg viewBox="0 0 340 170" className="ov2432-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2432-a"/><text x="177.0" y="135.0" className="ov2432-t">e1</text><text x="170" y="160" className="ov2432-t">answer 1</text></svg>
          <div className="ov2432-cap">Longest is 4 and ties go to the smaller id: answer e1</div>
        </div>
      </div>
      <div className="ov2432-goal">Goal: each task starts when the previous one ends, so durations come from consecutive leave times; one pass keeps the best employee</div>
    </div>
  )
}
