const css = `
.ov2467{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2467-title{font-size:0.9rem;color:var(--text-dim)}
.ov2467-stage{display:grid}
.ov2467-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2467-svg{width:100%;height:auto;max-height:190px}
.ov2467-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2467-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2467-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2467-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2467-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2467-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2467-f{fill:var(--primary)}
.ov2467-p{transform-box:fill-box;transform-origin:center;animation:ov2467-pulse 1.6s ease-in-out infinite}
.ov2467-m{animation:ov2467-mv 2s ease-in-out infinite}
.ov2467-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2467-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2467-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2467-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2467-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2467-s0{animation-name:ov2467-k0}
@keyframes ov2467-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2467-s1{animation-name:ov2467-k1}
@keyframes ov2467-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2467-s2{animation-name:ov2467-k2}
@media (prefers-reduced-motion: reduce){.ov2467-s{animation:none!important;opacity:0}.ov2467-s2{animation:none!important;opacity:1}.ov2467-m,.ov2467-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2467" role="img" aria-label="Most Profitable Path in a Tree: Bob walks to the root and reaches each node on his path at a fixed time; Alice walks down from the root, and the best leaf is the most profitable path">
      <style>{css}</style>
      <div className="ov2467-title">Most Profitable Path in a Tree</div>
      <div className="ov2467-stage">
        <div className="ov2467-s ov2467-s0">
          <svg viewBox="0 0 340 170" className="ov2467-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2467-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2467-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2467-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2467-l"/><circle cx="170" cy="25" r="16" className="ov2467-b"/><text x="170" y="29" className="ov2467-t">A</text><circle cx="90" cy="85" r="16" className="ov2467-b"/><text x="90" y="89" className="ov2467-t">1</text><circle cx="250" cy="85" r="16" className="ov2467-b"/><text x="250" y="89" className="ov2467-t">2</text><circle cx="60" cy="145" r="16" className="ov2467-b"/><text x="60" y="149" className="ov2467-t">B</text><circle cx="130" cy="145" r="16" className="ov2467-b"/><text x="130" y="149" className="ov2467-t">4</text></svg>
          <div className="ov2467-cap">Tree with Bob starting at a leaf and Alice at the root 0</div>
        </div>
        <div className="ov2467-s ov2467-s1">
          <svg viewBox="0 0 340 170" className="ov2467-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2467-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2467-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2467-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2467-l"/><circle cx="170" cy="25" r="16" className="ov2467-h"/><text x="170" y="29" className="ov2467-t">A</text><circle cx="90" cy="85" r="16" className="ov2467-h"/><text x="90" y="89" className="ov2467-t">1</text><circle cx="250" cy="85" r="16" className="ov2467-b"/><text x="250" y="89" className="ov2467-t">2</text><circle cx="60" cy="145" r="16" className="ov2467-h"/><text x="60" y="149" className="ov2467-t">B</text><circle cx="130" cy="145" r="16" className="ov2467-b"/><text x="130" y="149" className="ov2467-t">4</text></svg>
          <div className="ov2467-cap">Bob walks up 3 to 1 to 0; Alice walks down from 0 to 1 and 4</div>
        </div>
        <div className="ov2467-s ov2467-s2">
          <svg viewBox="0 0 340 170" className="ov2467-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2467-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2467-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2467-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2467-l"/><circle cx="170" cy="25" r="16" className="ov2467-a"/><text x="170" y="29" className="ov2467-t">A</text><circle cx="90" cy="85" r="16" className="ov2467-a"/><text x="90" y="89" className="ov2467-t">1</text><circle cx="250" cy="85" r="16" className="ov2467-b"/><text x="250" y="89" className="ov2467-t">2</text><circle cx="60" cy="145" r="16" className="ov2467-b"/><text x="60" y="149" className="ov2467-t">B</text><circle cx="130" cy="145" r="16" className="ov2467-a"/><text x="130" y="149" className="ov2467-t">4</text><text x="170" y="165" className="ov2467-t">answer is that reward</text></svg>
          <div className="ov2467-cap">Best path for Alice is the leaf with the largest reward</div>
        </div>
      </div>
      <div className="ov2467-goal">Goal: Bob walks to the root and reaches each node on his path at a fixed time; Alice walks down from the root, and the best leaf is the most profitable path</div>
    </div>
  )
}
