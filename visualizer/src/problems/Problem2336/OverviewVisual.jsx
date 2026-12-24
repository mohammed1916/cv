const css = `
.ov2336{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2336-title{font-size:0.9rem;color:var(--text-dim)}
.ov2336-stage{display:grid}
.ov2336-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2336-svg{width:100%;height:auto;max-height:190px}
.ov2336-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2336-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2336-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2336-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2336-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2336-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2336-f{fill:var(--primary)}
.ov2336-p{transform-box:fill-box;transform-origin:center;animation:ov2336-pulse 1.6s ease-in-out infinite}
.ov2336-m{animation:ov2336-mv 2s ease-in-out infinite}
.ov2336-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2336-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2336-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2336-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2336-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2336-s0{animation-name:ov2336-k0}
@keyframes ov2336-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2336-s1{animation-name:ov2336-k1}
@keyframes ov2336-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2336-s2{animation-name:ov2336-k2}
@media (prefers-reduced-motion: reduce){.ov2336-s{animation:none!important;opacity:0}.ov2336-s2{animation:none!important;opacity:1}.ov2336-m,.ov2336-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2336" role="img" aria-label="Smallest Number in Infinite Set: hand out numbers in order from a counter, and let numbers that are added back jump the queue through a min heap">
      <style>{css}</style>
      <div className="ov2336-title">Smallest Number in Infinite Set</div>
      <div className="ov2336-stage">
        <div className="ov2336-s ov2336-s0">
          <svg viewBox="0 0 340 170" className="ov2336-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2336-b"/><text x="65.0" y="75.0" className="ov2336-t">1</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2336-b"/><text x="121.0" y="75.0" className="ov2336-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2336-b"/><text x="177.0" y="75.0" className="ov2336-t">3</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2336-b"/><text x="233.0" y="75.0" className="ov2336-t">4</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2336-b"/><text x="289.0" y="75.0" className="ov2336-t">...</text></svg>
          <div className="ov2336-cap">The set starts as 1, 2, 3, 4, ... all present</div>
        </div>
        <div className="ov2336-s ov2336-s1">
          <svg viewBox="0 0 340 170" className="ov2336-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2336-h"/><text x="65.0" y="75.0" className="ov2336-t">1</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2336-h"/><text x="121.0" y="75.0" className="ov2336-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2336-b"/><text x="177.0" y="75.0" className="ov2336-t">3</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2336-b"/><text x="233.0" y="75.0" className="ov2336-t">4</text></svg>
          <div className="ov2336-cap">Pop takes 1 and 2 from the counter; both are gone</div>
        </div>
        <div className="ov2336-s ov2336-s2">
          <svg viewBox="0 0 340 170" className="ov2336-svg" role="presentation"><rect x="40" y="100" width="50" height="40" rx="6" className="ov2336-h"/><text x="65.0" y="125.0" className="ov2336-t">1</text><text x="170" y="60" className="ov2336-t">min heap: 1</text><text x="170" y="140" className="ov2336-d">pop returns 1 again</text></svg>
          <div className="ov2336-cap">Add 1 back: the heap holds 1 and it is the next smallest</div>
        </div>
      </div>
      <div className="ov2336-goal">Goal: hand out numbers in order from a counter, and let numbers that are added back jump the queue through a min heap</div>
    </div>
  )
}
