const css = `
.ov2398{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2398-title{font-size:0.9rem;color:var(--text-dim)}
.ov2398-stage{display:grid}
.ov2398-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2398-svg{width:100%;height:auto;max-height:190px}
.ov2398-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2398-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2398-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2398-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2398-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2398-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2398-f{fill:var(--primary)}
.ov2398-p{transform-box:fill-box;transform-origin:center;animation:ov2398-pulse 1.6s ease-in-out infinite}
.ov2398-m{animation:ov2398-mv 2s ease-in-out infinite}
.ov2398-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2398-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2398-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2398-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2398-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2398-s0{animation-name:ov2398-k0}
@keyframes ov2398-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2398-s1{animation-name:ov2398-k1}
@keyframes ov2398-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2398-s2{animation-name:ov2398-k2}
@media (prefers-reduced-motion: reduce){.ov2398-s{animation:none!important;opacity:0}.ov2398-s2{animation:none!important;opacity:1}.ov2398-m,.ov2398-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2398" role="img" aria-label="Maximum Number of Robots Within Budget: slide a window while a monotonic deque tracks the largest charge time and the running cost stays within budget">
      <style>{css}</style>
      <div className="ov2398-title">Maximum Number of Robots Within Budget</div>
      <div className="ov2398-stage">
        <div className="ov2398-s ov2398-s0">
          <svg viewBox="0 0 340 170" className="ov2398-svg" role="presentation"><rect x="40" y="50" width="66" height="40" rx="6" className="ov2398-b"/><text x="73.0" y="75.0" className="ov2398-t">c4</text><text x="73.0" y="106" className="ov2398-d">r1</text><rect x="112" y="50" width="66" height="40" rx="6" className="ov2398-b"/><text x="145.0" y="75.0" className="ov2398-t">c3</text><text x="145.0" y="106" className="ov2398-d">r2</text><rect x="184" y="50" width="66" height="40" rx="6" className="ov2398-b"/><text x="217.0" y="75.0" className="ov2398-t">c6</text><text x="217.0" y="106" className="ov2398-d">r3</text><rect x="256" y="50" width="66" height="40" rx="6" className="ov2398-b"/><text x="289.0" y="75.0" className="ov2398-t">c2</text><text x="289.0" y="106" className="ov2398-d">r4</text></svg>
          <div className="ov2398-cap">Robots with charge cost and running cost; budget 15</div>
        </div>
        <div className="ov2398-s ov2398-s1">
          <svg viewBox="0 0 340 170" className="ov2398-svg" role="presentation"><rect x="40" y="50" width="66" height="40" rx="6" className="ov2398-b"/><text x="73.0" y="75.0" className="ov2398-t">c4</text><rect x="112" y="50" width="66" height="40" rx="6" className="ov2398-h"/><text x="145.0" y="75.0" className="ov2398-t">c3</text><rect x="184" y="50" width="66" height="40" rx="6" className="ov2398-h"/><text x="217.0" y="75.0" className="ov2398-t">c6</text><rect x="256" y="50" width="66" height="40" rx="6" className="ov2398-b"/><text x="289.0" y="75.0" className="ov2398-t">c2</text><text x="170" y="140" className="ov2398-d">cost = max + k times sum</text></svg>
          <div className="ov2398-cap">Window of robots 2 and 3: max charge 6 plus 2 times running sum fits the budget</div>
        </div>
        <div className="ov2398-s ov2398-s2">
          <svg viewBox="0 0 340 170" className="ov2398-svg" role="presentation"><rect x="120" y="100" width="66" height="40" rx="6" className="ov2398-a"/><text x="153.0" y="125.0" className="ov2398-t">c3</text><rect x="192" y="100" width="66" height="40" rx="6" className="ov2398-a"/><text x="225.0" y="125.0" className="ov2398-t">c6</text><text x="170" y="160" className="ov2398-t">answer 2</text></svg>
          <div className="ov2398-cap">Window of 3 robots costs too much, so the answer is 2</div>
        </div>
      </div>
      <div className="ov2398-goal">Goal: slide a window while a monotonic deque tracks the largest charge time and the running cost stays within budget</div>
    </div>
  )
}
