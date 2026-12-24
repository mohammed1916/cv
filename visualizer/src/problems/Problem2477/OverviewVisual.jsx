const css = `
.ov2477{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2477-title{font-size:0.9rem;color:var(--text-dim)}
.ov2477-stage{display:grid}
.ov2477-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2477-svg{width:100%;height:auto;max-height:190px}
.ov2477-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2477-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2477-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2477-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2477-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2477-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2477-f{fill:var(--primary)}
.ov2477-p{transform-box:fill-box;transform-origin:center;animation:ov2477-pulse 1.6s ease-in-out infinite}
.ov2477-m{animation:ov2477-mv 2s ease-in-out infinite}
.ov2477-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2477-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2477-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2477-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2477-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2477-s0{animation-name:ov2477-k0}
@keyframes ov2477-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2477-s1{animation-name:ov2477-k1}
@keyframes ov2477-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2477-s2{animation-name:ov2477-k2}
@media (prefers-reduced-motion: reduce){.ov2477-s{animation:none!important;opacity:0}.ov2477-s2{animation:none!important;opacity:1}.ov2477-m,.ov2477-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2477" role="img" aria-label="Minimum Fuel Cost to Report to the Capital: each city sends its subtree of people upward in cars holding a fixed number of seats, so every edge costs the ceiling of its subtree size over the seats">
      <style>{css}</style>
      <div className="ov2477-title">Minimum Fuel Cost to Report to the Capital</div>
      <div className="ov2477-stage">
        <div className="ov2477-s ov2477-s0">
          <svg viewBox="0 0 340 170" className="ov2477-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2477-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2477-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2477-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2477-l"/><circle cx="170" cy="25" r="16" className="ov2477-b"/><text x="170" y="29" className="ov2477-t">0</text><circle cx="90" cy="85" r="16" className="ov2477-b"/><text x="90" y="89" className="ov2477-t">1</text><circle cx="250" cy="85" r="16" className="ov2477-b"/><text x="250" y="89" className="ov2477-t">2</text><circle cx="60" cy="145" r="16" className="ov2477-b"/><text x="60" y="149" className="ov2477-t">3</text><circle cx="130" cy="145" r="16" className="ov2477-b"/><text x="130" y="149" className="ov2477-t">4</text></svg>
          <div className="ov2477-cap">Tree rooted at the capital 0; each car has 2 seats</div>
        </div>
        <div className="ov2477-s ov2477-s1">
          <svg viewBox="0 0 340 170" className="ov2477-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2477-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2477-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2477-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2477-l"/><circle cx="170" cy="25" r="16" className="ov2477-b"/><text x="170" y="29" className="ov2477-t">0</text><circle cx="90" cy="85" r="16" className="ov2477-h"/><text x="90" y="89" className="ov2477-t">1</text><circle cx="250" cy="85" r="16" className="ov2477-b"/><text x="250" y="89" className="ov2477-t">2</text><circle cx="60" cy="145" r="16" className="ov2477-h"/><text x="60" y="149" className="ov2477-t">3</text><circle cx="130" cy="145" r="16" className="ov2477-h"/><text x="130" y="149" className="ov2477-t">4</text><text x="170" y="165" className="ov2477-d">2 cars</text></svg>
          <div className="ov2477-cap">Subtree of 1 has 3 people: ceil(3 over 2) = 2 cars on that edge</div>
        </div>
        <div className="ov2477-s ov2477-s2">
          <svg viewBox="0 0 340 170" className="ov2477-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2477-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2477-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2477-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2477-l"/><circle cx="170" cy="25" r="16" className="ov2477-b"/><text x="170" y="29" className="ov2477-t">0</text><circle cx="90" cy="85" r="16" className="ov2477-a"/><text x="90" y="89" className="ov2477-t">1</text><circle cx="250" cy="85" r="16" className="ov2477-a"/><text x="250" y="89" className="ov2477-t">2</text><circle cx="60" cy="145" r="16" className="ov2477-b"/><text x="60" y="149" className="ov2477-t">3</text><circle cx="130" cy="145" r="16" className="ov2477-b"/><text x="130" y="149" className="ov2477-t">4</text><text x="170" y="165" className="ov2477-t">answer summed</text></svg>
          <div className="ov2477-cap">Sum the cars over every edge for the answer</div>
        </div>
      </div>
      <div className="ov2477-goal">Goal: each city sends its subtree of people upward in cars holding a fixed number of seats, so every edge costs the ceiling of its subtree size over the seats</div>
    </div>
  )
}
