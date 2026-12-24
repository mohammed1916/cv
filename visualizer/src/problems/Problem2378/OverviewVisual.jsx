const css = `
.ov2378{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2378-title{font-size:0.9rem;color:var(--text-dim)}
.ov2378-stage{display:grid}
.ov2378-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2378-svg{width:100%;height:auto;max-height:190px}
.ov2378-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2378-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2378-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2378-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2378-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2378-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2378-f{fill:var(--primary)}
.ov2378-p{transform-box:fill-box;transform-origin:center;animation:ov2378-pulse 1.6s ease-in-out infinite}
.ov2378-m{animation:ov2378-mv 2s ease-in-out infinite}
.ov2378-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2378-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2378-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2378-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2378-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2378-s0{animation-name:ov2378-k0}
@keyframes ov2378-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2378-s1{animation-name:ov2378-k1}
@keyframes ov2378-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2378-s2{animation-name:ov2378-k2}
@media (prefers-reduced-motion: reduce){.ov2378-s{animation:none!important;opacity:0}.ov2378-s2{animation:none!important;opacity:1}.ov2378-m,.ov2378-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2378" role="img" aria-label="Choose Edges to Maximize Score in a Tree: post-order tree DP with two states per node: free, or matched to one child; empty selections allowed">
      <style>{css}</style>
      <div className="ov2378-title">Choose Edges to Maximize Score in a Tree</div>
      <div className="ov2378-stage">
        <div className="ov2378-s ov2378-s0">
          <svg viewBox="0 0 340 170" className="ov2378-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2378-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2378-l"/><line x1="90" y1="85" x2="90" y2="145" className="ov2378-l"/><circle cx="170" cy="25" r="16" className="ov2378-b"/><text x="170" y="29" className="ov2378-t">0</text><circle cx="90" cy="85" r="16" className="ov2378-b"/><text x="90" y="89" className="ov2378-t">1</text><circle cx="250" cy="85" r="16" className="ov2378-b"/><text x="250" y="89" className="ov2378-t">2</text><circle cx="90" cy="145" r="16" className="ov2378-b"/><text x="90" y="149" className="ov2378-t">3</text></svg>
          <div className="ov2378-cap">Tree with weights on nodes; leaves are computed first</div>
        </div>
        <div className="ov2378-s ov2378-s1">
          <svg viewBox="0 0 340 170" className="ov2378-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2378-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2378-l"/><line x1="90" y1="85" x2="90" y2="145" className="ov2378-l"/><circle cx="170" cy="25" r="16" className="ov2378-b"/><text x="170" y="29" className="ov2378-t">0</text><circle cx="90" cy="85" r="16" className="ov2378-b"/><text x="90" y="89" className="ov2378-t">1</text><circle cx="250" cy="85" r="16" className="ov2378-h"/><text x="250" y="89" className="ov2378-t">2</text><circle cx="90" cy="145" r="16" className="ov2378-h"/><text x="90" y="149" className="ov2378-t">3</text></svg>
          <div className="ov2378-cap">Post-order: leaf 3 and leaf 2 have two states each</div>
        </div>
        <div className="ov2378-s ov2378-s2">
          <svg viewBox="0 0 340 170" className="ov2378-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2378-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2378-l"/><line x1="90" y1="85" x2="90" y2="145" className="ov2378-l"/><circle cx="170" cy="25" r="16" className="ov2378-a"/><text x="170" y="29" className="ov2378-t">0</text><circle cx="90" cy="85" r="16" className="ov2378-b"/><text x="90" y="89" className="ov2378-t">1</text><circle cx="250" cy="85" r="16" className="ov2378-b"/><text x="250" y="89" className="ov2378-t">2</text><circle cx="90" cy="145" r="16" className="ov2378-b"/><text x="90" y="149" className="ov2378-t">3</text></svg>
          <div className="ov2378-cap">Node 0 picks the best of free or one matched child</div>
        </div>
      </div>
      <div className="ov2378-goal">Goal: post-order tree DP with two states per node: free, or matched to one child; empty selections allowed</div>
    </div>
  )
}
