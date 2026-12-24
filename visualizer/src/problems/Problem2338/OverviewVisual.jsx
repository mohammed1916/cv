const css = `
.ov2338{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2338-title{font-size:0.9rem;color:var(--text-dim)}
.ov2338-stage{display:grid}
.ov2338-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2338-svg{width:100%;height:auto;max-height:190px}
.ov2338-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2338-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2338-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2338-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2338-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2338-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2338-f{fill:var(--primary)}
.ov2338-p{transform-box:fill-box;transform-origin:center;animation:ov2338-pulse 1.6s ease-in-out infinite}
.ov2338-m{animation:ov2338-mv 2s ease-in-out infinite}
.ov2338-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2338-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2338-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2338-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2338-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2338-s0{animation-name:ov2338-k0}
@keyframes ov2338-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2338-s1{animation-name:ov2338-k1}
@keyframes ov2338-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2338-s2{animation-name:ov2338-k2}
@media (prefers-reduced-motion: reduce){.ov2338-s{animation:none!important;opacity:0}.ov2338-s2{animation:none!important;opacity:1}.ov2338-m,.ov2338-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2338" role="img" aria-label="Count the Number of Ideal Arrays: each element divides the next, so an ideal array is a divisor chain with repeats; count chains and where the repeats go">
      <style>{css}</style>
      <div className="ov2338-title">Count the Number of Ideal Arrays</div>
      <div className="ov2338-stage">
        <div className="ov2338-s ov2338-s0">
          <svg viewBox="0 0 340 170" className="ov2338-svg" role="presentation"><line x1="40" y1="80" x2="120" y2="80" className="ov2338-l"/><line x1="120" y1="80" x2="200" y2="80" className="ov2338-l"/><line x1="200" y1="80" x2="280" y2="80" className="ov2338-l"/><circle cx="40" cy="80" r="18" className="ov2338-b"/><text x="40" y="84" className="ov2338-t">1</text><circle cx="120" cy="80" r="18" className="ov2338-b"/><text x="120" y="84" className="ov2338-t">2</text><circle cx="200" cy="80" r="18" className="ov2338-b"/><text x="200" y="84" className="ov2338-t">4</text><circle cx="280" cy="80" r="18" className="ov2338-b"/><text x="280" y="84" className="ov2338-t">8</text></svg>
          <div className="ov2338-cap">Divisor chain 1 divides 2 divides 4 divides 8</div>
        </div>
        <div className="ov2338-s ov2338-s1">
          <svg viewBox="0 0 340 170" className="ov2338-svg" role="presentation"><line x1="40" y1="80" x2="120" y2="80" className="ov2338-l"/><line x1="120" y1="80" x2="200" y2="80" className="ov2338-l"/><line x1="200" y1="80" x2="280" y2="80" className="ov2338-l"/><circle cx="40" cy="80" r="18" className="ov2338-b"/><text x="40" y="84" className="ov2338-t">1</text><circle cx="120" cy="80" r="18" className="ov2338-h"/><text x="120" y="84" className="ov2338-t">2</text><circle cx="200" cy="80" r="18" className="ov2338-h"/><text x="200" y="84" className="ov2338-t">4</text><circle cx="280" cy="80" r="18" className="ov2338-b"/><text x="280" y="84" className="ov2338-t">8</text><text x="170" y="140" className="ov2338-d">repeats fill gaps</text></svg>
          <div className="ov2338-cap">A chain of 4 values can repeat any value, stretching the array length</div>
        </div>
        <div className="ov2338-s ov2338-s2">
          <svg viewBox="0 0 340 170" className="ov2338-svg" role="presentation"><text x="170" y="100" className="ov2338-t">chains times ways to place repeats</text><text x="170" y="130" className="ov2338-d">answer modulo a prime</text></svg>
          <div className="ov2338-cap">Count chains and choose gap positions with combinations</div>
        </div>
      </div>
      <div className="ov2338-goal">Goal: each element divides the next, so an ideal array is a divisor chain with repeats; count chains and where the repeats go</div>
    </div>
  )
}
