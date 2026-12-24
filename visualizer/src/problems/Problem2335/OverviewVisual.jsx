const css = `
.ov2335{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2335-title{font-size:0.9rem;color:var(--text-dim)}
.ov2335-stage{display:grid}
.ov2335-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2335-svg{width:100%;height:auto;max-height:190px}
.ov2335-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2335-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2335-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2335-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2335-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2335-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2335-f{fill:var(--primary)}
.ov2335-p{transform-box:fill-box;transform-origin:center;animation:ov2335-pulse 1.6s ease-in-out infinite}
.ov2335-m{animation:ov2335-mv 2s ease-in-out infinite}
.ov2335-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2335-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2335-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2335-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2335-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2335-s0{animation-name:ov2335-k0}
@keyframes ov2335-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2335-s1{animation-name:ov2335-k1}
@keyframes ov2335-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2335-s2{animation-name:ov2335-k2}
@media (prefers-reduced-motion: reduce){.ov2335-s{animation:none!important;opacity:0}.ov2335-s2{animation:none!important;opacity:1}.ov2335-m,.ov2335-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2335" role="img" aria-label="Minimum Amount of Time to Fill Cups: each second fill the two cups that need the most water; the answer is the larger of the tallest cup and half the total">
      <style>{css}</style>
      <div className="ov2335-title">Minimum Amount of Time to Fill Cups</div>
      <div className="ov2335-stage">
        <div className="ov2335-s ov2335-s0">
          <svg viewBox="0 0 340 170" className="ov2335-svg" role="presentation"><rect x="60" y="126" width="50" height="24" rx="3" className="ov2335-b"/><text x="85.0" y="121" className="ov2335-d">2</text><text x="85.0" y="164" className="ov2335-d">c1</text><rect x="126" y="90" width="50" height="60" rx="3" className="ov2335-b"/><text x="151.0" y="85" className="ov2335-d">5</text><text x="151.0" y="164" className="ov2335-d">c2</text><rect x="192" y="138" width="50" height="12" rx="3" className="ov2335-b"/><text x="217.0" y="133" className="ov2335-d">1</text><text x="217.0" y="164" className="ov2335-d">c3</text><line x1="54" y1="150" x2="258" y2="150" className="ov2335-l"/></svg>
          <div className="ov2335-cap">Cups needing 2, 5, 1 units of water</div>
        </div>
        <div className="ov2335-s ov2335-s1">
          <svg viewBox="0 0 340 170" className="ov2335-svg" role="presentation"><rect x="60" y="126" width="50" height="24" rx="3" className="ov2335-h"/><text x="85.0" y="121" className="ov2335-d">2</text><text x="85.0" y="164" className="ov2335-d">c1</text><rect x="126" y="90" width="50" height="60" rx="3" className="ov2335-h"/><text x="151.0" y="85" className="ov2335-d">5</text><text x="151.0" y="164" className="ov2335-d">c2</text><rect x="192" y="138" width="50" height="12" rx="3" className="ov2335-b"/><text x="217.0" y="133" className="ov2335-d">1</text><text x="217.0" y="164" className="ov2335-d">c3</text><line x1="54" y1="150" x2="258" y2="150" className="ov2335-l"/></svg>
          <div className="ov2335-cap">Second 1: fill the two largest, 5 and 2, leaving 4, 1, 1</div>
        </div>
        <div className="ov2335-s ov2335-s2">
          <svg viewBox="0 0 340 170" className="ov2335-svg" role="presentation"><rect x="60" y="150" width="50" height="0" rx="3" className="ov2335-b"/><text x="85.0" y="145" className="ov2335-d">0</text><rect x="126" y="150" width="50" height="0" rx="3" className="ov2335-b"/><text x="151.0" y="145" className="ov2335-d">0</text><rect x="192" y="150" width="50" height="0" rx="3" className="ov2335-b"/><text x="217.0" y="145" className="ov2335-d">0</text><line x1="54" y1="150" x2="258" y2="150" className="ov2335-l"/><text x="170" y="60" className="ov2335-t">answer 5 seconds</text></svg>
          <div className="ov2335-cap">Tallest cup needs 5 seconds, more than half the total of 8, so the answer is 5</div>
        </div>
      </div>
      <div className="ov2335-goal">Goal: each second fill the two cups that need the most water; the answer is the larger of the tallest cup and half the total</div>
    </div>
  )
}
