const css = `
.ov2360{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2360-title{font-size:0.9rem;color:var(--text-dim)}
.ov2360-stage{display:grid}
.ov2360-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2360-svg{width:100%;height:auto;max-height:190px}
.ov2360-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2360-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2360-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2360-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2360-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2360-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2360-f{fill:var(--primary)}
.ov2360-p{transform-box:fill-box;transform-origin:center;animation:ov2360-pulse 1.6s ease-in-out infinite}
.ov2360-m{animation:ov2360-mv 2s ease-in-out infinite}
.ov2360-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2360-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2360-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2360-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2360-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2360-s0{animation-name:ov2360-k0}
@keyframes ov2360-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2360-s1{animation-name:ov2360-k1}
@keyframes ov2360-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2360-s2{animation-name:ov2360-k2}
@media (prefers-reduced-motion: reduce){.ov2360-s{animation:none!important;opacity:0}.ov2360-s2{animation:none!important;opacity:1}.ov2360-m,.ov2360-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2360" role="img" aria-label="Longest Cycle in a Graph: each node has at most one outgoing edge, so walk from each unvisited node and measure the cycle when a walk meets itself">
      <style>{css}</style>
      <div className="ov2360-title">Longest Cycle in a Graph</div>
      <div className="ov2360-stage">
        <div className="ov2360-s ov2360-s0">
          <svg viewBox="0 0 340 170" className="ov2360-svg" role="presentation"><line x1="170" y1="40" x2="260" y2="90" className="ov2360-l"/><line x1="260" y1="90" x2="170" y2="140" className="ov2360-l"/><line x1="170" y1="140" x2="170" y2="40" className="ov2360-l"/><line x1="60" y1="90" x2="170" y2="40" className="ov2360-l"/><circle cx="170" cy="40" r="16" className="ov2360-b"/><text x="170" y="44" className="ov2360-t">0</text><circle cx="260" cy="90" r="16" className="ov2360-b"/><text x="260" y="94" className="ov2360-t">1</text><circle cx="170" cy="140" r="16" className="ov2360-b"/><text x="170" y="144" className="ov2360-t">2</text><circle cx="60" cy="90" r="16" className="ov2360-b"/><text x="60" y="94" className="ov2360-t">3</text></svg>
          <div className="ov2360-cap">Each node points to one next node; 0 to 1, 1 to 2, 2 to 0, 3 to 0</div>
        </div>
        <div className="ov2360-s ov2360-s1">
          <svg viewBox="0 0 340 170" className="ov2360-svg" role="presentation"><line x1="170" y1="40" x2="260" y2="90" className="ov2360-l"/><line x1="260" y1="90" x2="170" y2="140" className="ov2360-l"/><line x1="170" y1="140" x2="170" y2="40" className="ov2360-l"/><line x1="60" y1="90" x2="170" y2="40" className="ov2360-l"/><circle cx="170" cy="40" r="16" className="ov2360-h"/><text x="170" y="44" className="ov2360-t">0</text><circle cx="260" cy="90" r="16" className="ov2360-h"/><text x="260" y="94" className="ov2360-t">1</text><circle cx="170" cy="140" r="16" className="ov2360-h"/><text x="170" y="144" className="ov2360-t">2</text><circle cx="60" cy="90" r="16" className="ov2360-b"/><text x="60" y="94" className="ov2360-t">3</text></svg>
          <div className="ov2360-cap">Walk from 0: 0, 1, 2 and back to 0, a cycle of length 3</div>
        </div>
        <div className="ov2360-s ov2360-s2">
          <svg viewBox="0 0 340 170" className="ov2360-svg" role="presentation"><line x1="170" y1="40" x2="260" y2="90" className="ov2360-l"/><line x1="260" y1="90" x2="170" y2="140" className="ov2360-l"/><line x1="170" y1="140" x2="170" y2="40" className="ov2360-l"/><line x1="60" y1="90" x2="170" y2="40" className="ov2360-l"/><circle cx="170" cy="40" r="16" className="ov2360-a"/><text x="170" y="44" className="ov2360-t">0</text><circle cx="260" cy="90" r="16" className="ov2360-a"/><text x="260" y="94" className="ov2360-t">1</text><circle cx="170" cy="140" r="16" className="ov2360-a"/><text x="170" y="144" className="ov2360-t">2</text><circle cx="60" cy="90" r="16" className="ov2360-b"/><text x="60" y="94" className="ov2360-t">3</text><text x="170" y="165" className="ov2360-t">longest cycle 3</text></svg>
          <div className="ov2360-cap">Node 3 leads into the cycle but is not on it; the answer is 3</div>
        </div>
      </div>
      <div className="ov2360-goal">Goal: each node has at most one outgoing edge, so walk from each unvisited node and measure the cycle when a walk meets itself</div>
    </div>
  )
}
