const css = `
.ov2374{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2374-title{font-size:0.9rem;color:var(--text-dim)}
.ov2374-stage{display:grid}
.ov2374-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2374-svg{width:100%;height:auto;max-height:190px}
.ov2374-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2374-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2374-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2374-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2374-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2374-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2374-f{fill:var(--primary)}
.ov2374-p{transform-box:fill-box;transform-origin:center;animation:ov2374-pulse 1.6s ease-in-out infinite}
.ov2374-m{animation:ov2374-mv 2s ease-in-out infinite}
.ov2374-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2374-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2374-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2374-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2374-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2374-s0{animation-name:ov2374-k0}
@keyframes ov2374-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2374-s1{animation-name:ov2374-k1}
@keyframes ov2374-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2374-s2{animation-name:ov2374-k2}
@media (prefers-reduced-motion: reduce){.ov2374-s{animation:none!important;opacity:0}.ov2374-s2{animation:none!important;opacity:1}.ov2374-m,.ov2374-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2374" role="img" aria-label="Node With Highest Edge Score: each node adds its index to the score of the node it points to; the highest score wins, ties going to the smaller index">
      <style>{css}</style>
      <div className="ov2374-title">Node With Highest Edge Score</div>
      <div className="ov2374-stage">
        <div className="ov2374-s ov2374-s0">
          <svg viewBox="0 0 340 170" className="ov2374-svg" role="presentation"><line x1="60" y1="85" x2="170" y2="85" className="ov2374-l"/><line x1="60" y1="140" x2="170" y2="85" className="ov2374-l"/><line x1="170" y1="85" x2="60" y2="85" className="ov2374-l"/><line x1="280" y1="85" x2="170" y2="85" className="ov2374-l"/><circle cx="60" cy="85" r="16" className="ov2374-b"/><text x="60" y="89" className="ov2374-t">0</text><circle cx="60" cy="140" r="16" className="ov2374-b"/><text x="60" y="144" className="ov2374-t">1</text><circle cx="170" cy="85" r="16" className="ov2374-b"/><text x="170" y="89" className="ov2374-t">2</text><circle cx="280" cy="85" r="16" className="ov2374-b"/><text x="280" y="89" className="ov2374-t">3</text></svg>
          <div className="ov2374-cap">Edges: 0 to 2, 1 to 2, 2 to 0, 3 to 2</div>
        </div>
        <div className="ov2374-s ov2374-s1">
          <svg viewBox="0 0 340 170" className="ov2374-svg" role="presentation"><line x1="60" y1="85" x2="170" y2="85" className="ov2374-l"/><line x1="60" y1="140" x2="170" y2="85" className="ov2374-l"/><line x1="280" y1="85" x2="170" y2="85" className="ov2374-l"/><circle cx="60" cy="85" r="16" className="ov2374-h"/><text x="60" y="89" className="ov2374-t">0</text><circle cx="60" cy="140" r="16" className="ov2374-h"/><text x="60" y="144" className="ov2374-t">1</text><circle cx="170" cy="85" r="16" className="ov2374-h"/><text x="170" y="89" className="ov2374-t">2</text><circle cx="280" cy="85" r="16" className="ov2374-h"/><text x="280" y="89" className="ov2374-t">3</text></svg>
          <div className="ov2374-cap">Node 2 collects 0 + 1 + 3 = 4</div>
        </div>
        <div className="ov2374-s ov2374-s2">
          <svg viewBox="0 0 340 170" className="ov2374-svg" role="presentation"><line x1="60" y1="85" x2="170" y2="85" className="ov2374-l"/><line x1="60" y1="140" x2="170" y2="85" className="ov2374-l"/><line x1="280" y1="85" x2="170" y2="85" className="ov2374-l"/><circle cx="60" cy="85" r="16" className="ov2374-b"/><text x="60" y="89" className="ov2374-t">0</text><circle cx="60" cy="140" r="16" className="ov2374-b"/><text x="60" y="144" className="ov2374-t">1</text><circle cx="170" cy="85" r="16" className="ov2374-a"/><text x="170" y="89" className="ov2374-t">2</text><circle cx="280" cy="85" r="16" className="ov2374-b"/><text x="280" y="89" className="ov2374-t">3</text></svg>
          <div className="ov2374-cap">Node 2 has the highest score 4, so the answer is 2</div>
        </div>
      </div>
      <div className="ov2374-goal">Goal: each node adds its index to the score of the node it points to; the highest score wins, ties going to the smaller index</div>
    </div>
  )
}
