const css = `
.ov2368{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2368-title{font-size:0.9rem;color:var(--text-dim)}
.ov2368-stage{display:grid}
.ov2368-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2368-svg{width:100%;height:auto;max-height:190px}
.ov2368-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2368-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2368-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2368-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2368-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2368-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2368-f{fill:var(--primary)}
.ov2368-p{transform-box:fill-box;transform-origin:center;animation:ov2368-pulse 1.6s ease-in-out infinite}
.ov2368-m{animation:ov2368-mv 2s ease-in-out infinite}
.ov2368-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2368-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2368-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2368-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2368-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2368-s0{animation-name:ov2368-k0}
@keyframes ov2368-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2368-s1{animation-name:ov2368-k1}
@keyframes ov2368-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2368-s2{animation-name:ov2368-k2}
@media (prefers-reduced-motion: reduce){.ov2368-s{animation:none!important;opacity:0}.ov2368-s2{animation:none!important;opacity:1}.ov2368-m,.ov2368-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2368" role="img" aria-label="Reachable Nodes With Restrictions: search outward from node 0 in the tree, never stepping onto a restricted node, and count the nodes reached">
      <style>{css}</style>
      <div className="ov2368-title">Reachable Nodes With Restrictions</div>
      <div className="ov2368-stage">
        <div className="ov2368-s ov2368-s0">
          <svg viewBox="0 0 340 170" className="ov2368-svg" role="presentation"><line x1="170" y1="25" x2="100" y2="85" className="ov2368-l"/><line x1="170" y1="25" x2="240" y2="85" className="ov2368-l"/><line x1="100" y1="85" x2="60" y2="145" className="ov2368-l"/><line x1="100" y1="85" x2="140" y2="145" className="ov2368-l"/><line x1="240" y1="85" x2="240" y2="145" className="ov2368-l"/><circle cx="170" cy="25" r="16" className="ov2368-b"/><text x="170" y="29" className="ov2368-t">0</text><circle cx="100" cy="85" r="16" className="ov2368-b"/><text x="100" y="89" className="ov2368-t">1</text><circle cx="240" cy="85" r="16" className="ov2368-f"/><text x="240" y="89" className="ov2368-t">2</text><circle cx="60" cy="145" r="16" className="ov2368-b"/><text x="60" y="149" className="ov2368-t">3</text><circle cx="140" cy="145" r="16" className="ov2368-b"/><text x="140" y="149" className="ov2368-t">4</text><circle cx="240" cy="145" r="16" className="ov2368-f"/><text x="240" y="149" className="ov2368-t">5</text></svg>
          <div className="ov2368-cap">Tree rooted at 0; nodes 2 and 5 are restricted</div>
        </div>
        <div className="ov2368-s ov2368-s1">
          <svg viewBox="0 0 340 170" className="ov2368-svg" role="presentation"><line x1="170" y1="25" x2="100" y2="85" className="ov2368-l"/><line x1="170" y1="25" x2="240" y2="85" className="ov2368-l"/><line x1="100" y1="85" x2="60" y2="145" className="ov2368-l"/><line x1="100" y1="85" x2="140" y2="145" className="ov2368-l"/><line x1="240" y1="85" x2="240" y2="145" className="ov2368-l"/><circle cx="170" cy="25" r="16" className="ov2368-h"/><text x="170" y="29" className="ov2368-t">0</text><circle cx="100" cy="85" r="16" className="ov2368-h"/><text x="100" y="89" className="ov2368-t">1</text><circle cx="240" cy="85" r="16" className="ov2368-f"/><text x="240" y="89" className="ov2368-t">2</text><circle cx="60" cy="145" r="16" className="ov2368-h"/><text x="60" y="149" className="ov2368-t">3</text><circle cx="140" cy="145" r="16" className="ov2368-h"/><text x="140" y="149" className="ov2368-t">4</text><circle cx="240" cy="145" r="16" className="ov2368-f"/><text x="240" y="149" className="ov2368-t">5</text></svg>
          <div className="ov2368-cap">Search goes 0 to 1, then 3 and 4; 2 is blocked</div>
        </div>
        <div className="ov2368-s ov2368-s2">
          <svg viewBox="0 0 340 170" className="ov2368-svg" role="presentation"><line x1="170" y1="25" x2="100" y2="85" className="ov2368-l"/><line x1="170" y1="25" x2="240" y2="85" className="ov2368-l"/><line x1="100" y1="85" x2="60" y2="145" className="ov2368-l"/><line x1="100" y1="85" x2="140" y2="145" className="ov2368-l"/><line x1="240" y1="85" x2="240" y2="145" className="ov2368-l"/><circle cx="170" cy="25" r="16" className="ov2368-a"/><text x="170" y="29" className="ov2368-t">0</text><circle cx="100" cy="85" r="16" className="ov2368-a"/><text x="100" y="89" className="ov2368-t">1</text><circle cx="240" cy="85" r="16" className="ov2368-f"/><text x="240" y="89" className="ov2368-t">2</text><circle cx="60" cy="145" r="16" className="ov2368-a"/><text x="60" y="149" className="ov2368-t">3</text><circle cx="140" cy="145" r="16" className="ov2368-a"/><text x="140" y="149" className="ov2368-t">4</text><circle cx="240" cy="145" r="16" className="ov2368-f"/><text x="240" y="149" className="ov2368-t">5</text><text x="170" y="165" className="ov2368-t">answer 4</text></svg>
          <div className="ov2368-cap">Reached nodes: 0, 1, 3, 4, so the count is 4</div>
        </div>
      </div>
      <div className="ov2368-goal">Goal: search outward from node 0 in the tree, never stepping onto a restricted node, and count the nodes reached</div>
    </div>
  )
}
