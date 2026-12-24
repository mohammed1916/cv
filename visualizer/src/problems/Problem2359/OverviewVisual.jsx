const css = `
.ov2359{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2359-title{font-size:0.9rem;color:var(--text-dim)}
.ov2359-stage{display:grid}
.ov2359-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2359-svg{width:100%;height:auto;max-height:190px}
.ov2359-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2359-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2359-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2359-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2359-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2359-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2359-f{fill:var(--primary)}
.ov2359-p{transform-box:fill-box;transform-origin:center;animation:ov2359-pulse 1.6s ease-in-out infinite}
.ov2359-m{animation:ov2359-mv 2s ease-in-out infinite}
.ov2359-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2359-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2359-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2359-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2359-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2359-s0{animation-name:ov2359-k0}
@keyframes ov2359-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2359-s1{animation-name:ov2359-k1}
@keyframes ov2359-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2359-s2{animation-name:ov2359-k2}
@media (prefers-reduced-motion: reduce){.ov2359-s{animation:none!important;opacity:0}.ov2359-s2{animation:none!important;opacity:1}.ov2359-m,.ov2359-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2359" role="img" aria-label="Find Closest Node to Given Two Nodes: each node has one outgoing edge, so walking from each start gives distances; pick the shared node with the smallest larger distance">
      <style>{css}</style>
      <div className="ov2359-title">Find Closest Node to Given Two Nodes</div>
      <div className="ov2359-stage">
        <div className="ov2359-s ov2359-s0">
          <svg viewBox="0 0 340 170" className="ov2359-svg" role="presentation"><line x1="60" y1="40" x2="170" y2="85" className="ov2359-l"/><line x1="60" y1="130" x2="170" y2="85" className="ov2359-l"/><line x1="170" y1="85" x2="280" y2="85" className="ov2359-l"/><circle cx="60" cy="40" r="16" className="ov2359-b"/><text x="60" y="44" className="ov2359-t">0</text><circle cx="60" cy="130" r="16" className="ov2359-b"/><text x="60" y="134" className="ov2359-t">1</text><circle cx="170" cy="85" r="16" className="ov2359-b"/><text x="170" y="89" className="ov2359-t">2</text><circle cx="280" cy="85" r="16" className="ov2359-b"/><text x="280" y="89" className="ov2359-t">3</text></svg>
          <div className="ov2359-cap">Edges: 0 to 2, 1 to 2, 2 to 3; start nodes 0 and 1</div>
        </div>
        <div className="ov2359-s ov2359-s1">
          <svg viewBox="0 0 340 170" className="ov2359-svg" role="presentation"><line x1="60" y1="40" x2="170" y2="85" className="ov2359-l"/><line x1="60" y1="130" x2="170" y2="85" className="ov2359-l"/><line x1="170" y1="85" x2="280" y2="85" className="ov2359-l"/><circle cx="60" cy="40" r="16" className="ov2359-h"/><text x="60" y="44" className="ov2359-t">0</text><circle cx="60" cy="130" r="16" className="ov2359-b"/><text x="60" y="134" className="ov2359-t">1</text><circle cx="170" cy="85" r="16" className="ov2359-h"/><text x="170" y="89" className="ov2359-t">2</text><circle cx="280" cy="85" r="16" className="ov2359-b"/><text x="280" y="89" className="ov2359-t">3</text></svg>
          <div className="ov2359-cap">Walk from node 0: distances 0 at 0, 1 at 2, 2 at 3</div>
        </div>
        <div className="ov2359-s ov2359-s2">
          <svg viewBox="0 0 340 170" className="ov2359-svg" role="presentation"><line x1="60" y1="40" x2="170" y2="85" className="ov2359-l"/><line x1="60" y1="130" x2="170" y2="85" className="ov2359-l"/><line x1="170" y1="85" x2="280" y2="85" className="ov2359-l"/><circle cx="60" cy="40" r="16" className="ov2359-b"/><text x="60" y="44" className="ov2359-t">0</text><circle cx="60" cy="130" r="16" className="ov2359-b"/><text x="60" y="134" className="ov2359-t">1</text><circle cx="170" cy="85" r="16" className="ov2359-a"/><text x="170" y="89" className="ov2359-t">2</text><circle cx="280" cy="85" r="16" className="ov2359-b"/><text x="280" y="89" className="ov2359-t">3</text></svg>
          <div className="ov2359-cap">Node 2 is shared; the larger distance is 1, so it is the closest common node</div>
        </div>
      </div>
      <div className="ov2359-goal">Goal: each node has one outgoing edge, so walking from each start gives distances; pick the shared node with the smallest larger distance</div>
    </div>
  )
}
