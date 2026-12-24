const css = `
.ov2454{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2454-title{font-size:0.9rem;color:var(--text-dim)}
.ov2454-stage{display:grid}
.ov2454-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2454-svg{width:100%;height:auto;max-height:190px}
.ov2454-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2454-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2454-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2454-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2454-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2454-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2454-f{fill:var(--primary)}
.ov2454-p{transform-box:fill-box;transform-origin:center;animation:ov2454-pulse 1.6s ease-in-out infinite}
.ov2454-m{animation:ov2454-mv 2s ease-in-out infinite}
.ov2454-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2454-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2454-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2454-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2454-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2454-s0{animation-name:ov2454-k0}
@keyframes ov2454-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2454-s1{animation-name:ov2454-k1}
@keyframes ov2454-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2454-s2{animation-name:ov2454-k2}
@media (prefers-reduced-motion: reduce){.ov2454-s{animation:none!important;opacity:0}.ov2454-s2{animation:none!important;opacity:1}.ov2454-m,.ov2454-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2454" role="img" aria-label="Next Greater Element IV: find for each index the second later value that is strictly greater than its value, using two monotonic stacks">
      <style>{css}</style>
      <div className="ov2454-title">Next Greater Element IV</div>
      <div className="ov2454-stage">
        <div className="ov2454-s ov2454-s0">
          <svg viewBox="0 0 340 170" className="ov2454-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2454-b"/><text x="65.0" y="75.0" className="ov2454-t">2</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2454-b"/><text x="121.0" y="75.0" className="ov2454-t">4</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2454-b"/><text x="177.0" y="75.0" className="ov2454-t">3</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2454-b"/><text x="233.0" y="75.0" className="ov2454-t">5</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2454-b"/><text x="289.0" y="75.0" className="ov2454-t">1</text></svg>
          <div className="ov2454-cap">Values 2 4 3 5 1: each index needs its second greater later value</div>
        </div>
        <div className="ov2454-s ov2454-s1">
          <svg viewBox="0 0 340 170" className="ov2454-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2454-h"/><text x="65.0" y="75.0" className="ov2454-t">2</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2454-h"/><text x="121.0" y="75.0" className="ov2454-t">4</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2454-b"/><text x="177.0" y="75.0" className="ov2454-t">3</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2454-b"/><text x="233.0" y="75.0" className="ov2454-t">5</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2454-b"/><text x="289.0" y="75.0" className="ov2454-t">1</text><text x="170" y="140" className="ov2454-d">two stacks move values across</text></svg>
          <div className="ov2454-cap">First stack: pending indices waiting for a greater value; second stack holds those already found once</div>
        </div>
        <div className="ov2454-s ov2454-s2">
          <svg viewBox="0 0 340 170" className="ov2454-svg" role="presentation"><rect x="40" y="100" width="50" height="40" rx="6" className="ov2454-a"/><text x="65.0" y="125.0" className="ov2454-t">5</text><rect x="96" y="100" width="50" height="40" rx="6" className="ov2454-a"/><text x="121.0" y="125.0" className="ov2454-t">5</text><rect x="152" y="100" width="50" height="40" rx="6" className="ov2454-a"/><text x="177.0" y="125.0" className="ov2454-t">5</text><rect x="208" y="100" width="50" height="40" rx="6" className="ov2454-a"/><text x="233.0" y="125.0" className="ov2454-t">-1</text><rect x="264" y="100" width="50" height="40" rx="6" className="ov2454-a"/><text x="289.0" y="125.0" className="ov2454-t">-1</text><text x="170" y="160" className="ov2454-t">second greater values</text></svg>
          <div className="ov2454-cap">Answers: 5, 5, 5, -1, -1</div>
        </div>
      </div>
      <div className="ov2454-goal">Goal: find for each index the second later value that is strictly greater than its value, using two monotonic stacks</div>
    </div>
  )
}
