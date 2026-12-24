const css = `
.ov2331{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2331-title{font-size:0.9rem;color:var(--text-dim)}
.ov2331-stage{display:grid}
.ov2331-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2331-svg{width:100%;height:auto;max-height:190px}
.ov2331-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2331-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2331-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2331-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2331-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2331-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2331-f{fill:var(--primary)}
.ov2331-p{transform-box:fill-box;transform-origin:center;animation:ov2331-pulse 1.6s ease-in-out infinite}
.ov2331-m{animation:ov2331-mv 2s ease-in-out infinite}
.ov2331-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2331-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2331-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2331-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2331-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2331-s0{animation-name:ov2331-k0}
@keyframes ov2331-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2331-s1{animation-name:ov2331-k1}
@keyframes ov2331-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2331-s2{animation-name:ov2331-k2}
@media (prefers-reduced-motion: reduce){.ov2331-s{animation:none!important;opacity:0}.ov2331-s2{animation:none!important;opacity:1}.ov2331-m,.ov2331-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2331" role="img" aria-label="Evaluate Boolean Binary Tree: evaluate the full binary tree bottom-up: leaves are booleans and internal nodes apply OR or AND to their children">
      <style>{css}</style>
      <div className="ov2331-title">Evaluate Boolean Binary Tree</div>
      <div className="ov2331-stage">
        <div className="ov2331-s ov2331-s0">
          <svg viewBox="0 0 340 170" className="ov2331-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2331-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2331-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2331-l"/><line x1="90" y1="85" x2="120" y2="145" className="ov2331-l"/><line x1="250" y1="85" x2="250" y2="145" className="ov2331-l"/><circle cx="170" cy="25" r="16" className="ov2331-b"/><text x="170" y="29" className="ov2331-t">OR</text><circle cx="90" cy="85" r="16" className="ov2331-b"/><text x="90" y="89" className="ov2331-t">AND</text><circle cx="250" cy="85" r="16" className="ov2331-b"/><text x="250" y="89" className="ov2331-t">1</text><circle cx="60" cy="145" r="16" className="ov2331-b"/><text x="60" y="149" className="ov2331-t">1</text><circle cx="120" cy="145" r="16" className="ov2331-b"/><text x="120" y="149" className="ov2331-t">0</text><circle cx="250" cy="145" r="16" className="ov2331-b"/><text x="250" y="149" className="ov2331-t">0</text></svg>
          <div className="ov2331-cap">Leaves hold true or false; internal nodes are OR or AND</div>
        </div>
        <div className="ov2331-s ov2331-s1">
          <svg viewBox="0 0 340 170" className="ov2331-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2331-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2331-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2331-l"/><line x1="90" y1="85" x2="120" y2="145" className="ov2331-l"/><line x1="250" y1="85" x2="250" y2="145" className="ov2331-l"/><circle cx="170" cy="25" r="16" className="ov2331-b"/><text x="170" y="29" className="ov2331-t">OR</text><circle cx="90" cy="85" r="16" className="ov2331-h"/><text x="90" y="89" className="ov2331-t">0</text><circle cx="250" cy="85" r="16" className="ov2331-b"/><text x="250" y="89" className="ov2331-t">1</text><circle cx="60" cy="145" r="16" className="ov2331-b"/><text x="60" y="149" className="ov2331-t">1</text><circle cx="120" cy="145" r="16" className="ov2331-h"/><text x="120" y="149" className="ov2331-t">0</text><circle cx="250" cy="145" r="16" className="ov2331-b"/><text x="250" y="149" className="ov2331-t">0</text></svg>
          <div className="ov2331-cap">Bottom-up: AND of 1 and 0 is 0; the OR node on the right gives 0</div>
        </div>
        <div className="ov2331-s ov2331-s2">
          <svg viewBox="0 0 340 170" className="ov2331-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2331-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2331-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2331-l"/><line x1="90" y1="85" x2="120" y2="145" className="ov2331-l"/><line x1="250" y1="85" x2="250" y2="145" className="ov2331-l"/><circle cx="170" cy="25" r="16" className="ov2331-a"/><text x="170" y="29" className="ov2331-t">1</text><circle cx="90" cy="85" r="16" className="ov2331-b"/><text x="90" y="89" className="ov2331-t">0</text><circle cx="250" cy="85" r="16" className="ov2331-b"/><text x="250" y="89" className="ov2331-t">1</text><circle cx="60" cy="145" r="16" className="ov2331-b"/><text x="60" y="149" className="ov2331-t">1</text><circle cx="120" cy="145" r="16" className="ov2331-b"/><text x="120" y="149" className="ov2331-t">0</text><circle cx="250" cy="145" r="16" className="ov2331-b"/><text x="250" y="149" className="ov2331-t">0</text></svg>
          <div className="ov2331-cap">Root OR of 0 and 1 is 1, so the answer is true</div>
        </div>
      </div>
      <div className="ov2331-goal">Goal: evaluate the full binary tree bottom-up: leaves are booleans and internal nodes apply OR or AND to their children</div>
    </div>
  )
}
