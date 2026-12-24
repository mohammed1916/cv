const css = `
.ov2365{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2365-title{font-size:0.9rem;color:var(--text-dim)}
.ov2365-stage{display:grid}
.ov2365-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2365-svg{width:100%;height:auto;max-height:190px}
.ov2365-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2365-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2365-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2365-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2365-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2365-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2365-f{fill:var(--primary)}
.ov2365-p{transform-box:fill-box;transform-origin:center;animation:ov2365-pulse 1.6s ease-in-out infinite}
.ov2365-m{animation:ov2365-mv 2s ease-in-out infinite}
.ov2365-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2365-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2365-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2365-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2365-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2365-s0{animation-name:ov2365-k0}
@keyframes ov2365-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2365-s1{animation-name:ov2365-k1}
@keyframes ov2365-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2365-s2{animation-name:ov2365-k2}
@media (prefers-reduced-motion: reduce){.ov2365-s{animation:none!important;opacity:0}.ov2365-s2{animation:none!important;opacity:1}.ov2365-m,.ov2365-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2365" role="img" aria-label="Task Scheduler II: process tasks in order; when a task repeats too soon, jump the calendar forward until its space gap is met">
      <style>{css}</style>
      <div className="ov2365-title">Task Scheduler II</div>
      <div className="ov2365-stage">
        <div className="ov2365-s ov2365-s0">
          <svg viewBox="0 0 340 170" className="ov2365-svg" role="presentation"><rect x="60" y="50" width="84" height="40" rx="6" className="ov2365-b"/><text x="102.0" y="75.0" className="ov2365-t">T1 d1</text><rect x="150" y="50" width="84" height="40" rx="6" className="ov2365-b"/><text x="192.0" y="75.0" className="ov2365-t">T2 d2</text><rect x="240" y="50" width="84" height="40" rx="6" className="ov2365-b"/><text x="282.0" y="75.0" className="ov2365-t">T1 ?</text></svg>
          <div className="ov2365-cap">Tasks 1 2 1 with a space of 3 days between repeats</div>
        </div>
        <div className="ov2365-s ov2365-s1">
          <svg viewBox="0 0 340 170" className="ov2365-svg" role="presentation"><rect x="60" y="50" width="84" height="40" rx="6" className="ov2365-b"/><text x="102.0" y="75.0" className="ov2365-t">T1 d1</text><rect x="150" y="50" width="84" height="40" rx="6" className="ov2365-b"/><text x="192.0" y="75.0" className="ov2365-t">T2 d2</text><rect x="240" y="50" width="84" height="40" rx="6" className="ov2365-h"/><text x="282.0" y="75.0" className="ov2365-t">T1 d4</text><text x="170" y="140" className="ov2365-d">calendar jumps to 4</text></svg>
          <div className="ov2365-cap">Task 1 repeats at day 3, which is too soon; jump to day 4</div>
        </div>
        <div className="ov2365-s ov2365-s2">
          <svg viewBox="0 0 340 170" className="ov2365-svg" role="presentation"><text x="170" y="120" className="ov2365-t">answer 4 days</text></svg>
          <div className="ov2365-cap">Total days used: 4</div>
        </div>
      </div>
      <div className="ov2365-goal">Goal: process tasks in order; when a task repeats too soon, jump the calendar forward until its space gap is met</div>
    </div>
  )
}
