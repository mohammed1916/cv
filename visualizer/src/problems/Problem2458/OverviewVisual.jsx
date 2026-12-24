const css = `
.ov2458{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2458-title{font-size:0.9rem;color:var(--text-dim)}
.ov2458-stage{display:grid}
.ov2458-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2458-svg{width:100%;height:auto;max-height:190px}
.ov2458-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2458-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2458-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2458-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2458-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2458-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2458-f{fill:var(--primary)}
.ov2458-p{transform-box:fill-box;transform-origin:center;animation:ov2458-pulse 1.6s ease-in-out infinite}
.ov2458-m{animation:ov2458-mv 2s ease-in-out infinite}
.ov2458-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2458-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2458-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2458-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2458-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2458-s0{animation-name:ov2458-k0}
@keyframes ov2458-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2458-s1{animation-name:ov2458-k1}
@keyframes ov2458-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2458-s2{animation-name:ov2458-k2}
@media (prefers-reduced-motion: reduce){.ov2458-s{animation:none!important;opacity:0}.ov2458-s2{animation:none!important;opacity:1}.ov2458-m,.ov2458-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2458" role="img" aria-label="Height of Binary Tree After Subtree Removal Queries: for each node, the height left after removing its subtree is the larger of the height above it and the tallest path through its parent that avoids it">
      <style>{css}</style>
      <div className="ov2458-title">Height of Binary Tree After Subtree Removal Queries</div>
      <div className="ov2458-stage">
        <div className="ov2458-s ov2458-s0">
          <svg viewBox="0 0 340 170" className="ov2458-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2458-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2458-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2458-l"/><line x1="90" y1="85" x2="120" y2="145" className="ov2458-l"/><circle cx="170" cy="25" r="16" className="ov2458-b"/><text x="170" y="29" className="ov2458-t">a</text><circle cx="90" cy="85" r="16" className="ov2458-b"/><text x="90" y="89" className="ov2458-t">b</text><circle cx="250" cy="85" r="16" className="ov2458-b"/><text x="250" y="89" className="ov2458-t">c</text><circle cx="60" cy="145" r="16" className="ov2458-b"/><text x="60" y="149" className="ov2458-t">d</text><circle cx="120" cy="145" r="16" className="ov2458-b"/><text x="120" y="149" className="ov2458-t">e</text></svg>
          <div className="ov2458-cap">Tree with a long left branch and a short right branch</div>
        </div>
        <div className="ov2458-s ov2458-s1">
          <svg viewBox="0 0 340 170" className="ov2458-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2458-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2458-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2458-l"/><line x1="90" y1="85" x2="120" y2="145" className="ov2458-l"/><circle cx="170" cy="25" r="16" className="ov2458-h"/><text x="170" y="29" className="ov2458-t">a</text><circle cx="90" cy="85" r="16" className="ov2458-f"/><text x="90" y="89" className="ov2458-t">b</text><circle cx="250" cy="85" r="16" className="ov2458-h"/><text x="250" y="89" className="ov2458-t">c</text><circle cx="60" cy="145" r="16" className="ov2458-f"/><text x="60" y="149" className="ov2458-t">d</text><circle cx="120" cy="145" r="16" className="ov2458-f"/><text x="120" y="149" className="ov2458-t">e</text></svg>
          <div className="ov2458-cap">Remove subtree b: the height comes from the path through c</div>
        </div>
        <div className="ov2458-s ov2458-s2">
          <svg viewBox="0 0 340 170" className="ov2458-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2458-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2458-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2458-l"/><line x1="90" y1="85" x2="120" y2="145" className="ov2458-l"/><circle cx="170" cy="25" r="16" className="ov2458-b"/><text x="170" y="29" className="ov2458-t">a</text><circle cx="90" cy="85" r="16" className="ov2458-b"/><text x="90" y="89" className="ov2458-t">b</text><circle cx="250" cy="85" r="16" className="ov2458-a"/><text x="250" y="89" className="ov2458-t">c</text><circle cx="60" cy="145" r="16" className="ov2458-b"/><text x="60" y="149" className="ov2458-t">d</text><circle cx="120" cy="145" r="16" className="ov2458-b"/><text x="120" y="149" className="ov2458-t">e</text><text x="170" y="165" className="ov2458-t">answer per query</text></svg>
          <div className="ov2458-cap">Each query reads a precomputed height in one step</div>
        </div>
      </div>
      <div className="ov2458-goal">Goal: for each node, the height left after removing its subtree is the larger of the height above it and the tallest path through its parent that avoids it</div>
    </div>
  )
}
