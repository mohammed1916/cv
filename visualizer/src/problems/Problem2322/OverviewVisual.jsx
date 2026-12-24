const css = `
.ov2322{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2322-title{font-size:0.9rem;color:var(--text-dim)}
.ov2322-stage{display:grid}
.ov2322-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2322-svg{width:100%;height:auto;max-height:190px}
.ov2322-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2322-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2322-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2322-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2322-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2322-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2322-f{fill:var(--primary)}
.ov2322-p{transform-box:fill-box;transform-origin:center;animation:ov2322-pulse 1.6s ease-in-out infinite}
.ov2322-m{animation:ov2322-mv 2s ease-in-out infinite}
.ov2322-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2322-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2322-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2322-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2322-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2322-s0{animation-name:ov2322-k0}
@keyframes ov2322-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2322-s1{animation-name:ov2322-k1}
@keyframes ov2322-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2322-s2{animation-name:ov2322-k2}
@media (prefers-reduced-motion: reduce){.ov2322-s{animation:none!important;opacity:0}.ov2322-s2{animation:none!important;opacity:1}.ov2322-m,.ov2322-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2322" role="img" aria-label="Minimum Score After Removals on a Tree: removing two edges makes three parts; with subtree XORs known, each pair of cut edges is scored in constant time">
      <style>{css}</style>
      <div className="ov2322-title">Minimum Score After Removals on a Tree</div>
      <div className="ov2322-stage">
        <div className="ov2322-s ov2322-s0">
          <svg viewBox="0 0 340 170" className="ov2322-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="80" className="ov2322-l"/><line x1="170" y1="25" x2="250" y2="80" className="ov2322-l"/><line x1="90" y1="80" x2="60" y2="140" className="ov2322-l"/><line x1="90" y1="80" x2="130" y2="140" className="ov2322-l"/><line x1="250" y1="80" x2="250" y2="140" className="ov2322-l"/><circle cx="170" cy="25" r="16" className="ov2322-b"/><text x="170" y="29" className="ov2322-t">0</text><circle cx="90" cy="80" r="16" className="ov2322-b"/><text x="90" y="84" className="ov2322-t">1</text><circle cx="250" cy="80" r="16" className="ov2322-b"/><text x="250" y="84" className="ov2322-t">2</text><circle cx="60" cy="140" r="16" className="ov2322-b"/><text x="60" y="144" className="ov2322-t">3</text><circle cx="130" cy="140" r="16" className="ov2322-b"/><text x="130" y="144" className="ov2322-t">4</text><circle cx="250" cy="140" r="16" className="ov2322-b"/><text x="250" y="144" className="ov2322-t">5</text></svg>
          <div className="ov2322-cap">A small tree; subtree XOR values are labelled on each node</div>
        </div>
        <div className="ov2322-s ov2322-s1">
          <svg viewBox="0 0 340 170" className="ov2322-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="80" className="ov2322-l"/><line x1="170" y1="25" x2="250" y2="80" className="ov2322-l"/><line x1="90" y1="80" x2="60" y2="140" className="ov2322-l"/><line x1="90" y1="80" x2="130" y2="140" className="ov2322-l"/><line x1="250" y1="80" x2="250" y2="140" className="ov2322-l"/><circle cx="170" cy="25" r="16" className="ov2322-b"/><text x="170" y="29" className="ov2322-t">0</text><circle cx="90" cy="80" r="16" className="ov2322-h"/><text x="90" y="84" className="ov2322-t">1</text><circle cx="250" cy="80" r="16" className="ov2322-h"/><text x="250" y="84" className="ov2322-t">2</text><circle cx="60" cy="140" r="16" className="ov2322-b"/><text x="60" y="144" className="ov2322-t">3</text><circle cx="130" cy="140" r="16" className="ov2322-b"/><text x="130" y="144" className="ov2322-t">4</text><circle cx="250" cy="140" r="16" className="ov2322-b"/><text x="250" y="144" className="ov2322-t">5</text></svg>
          <div className="ov2322-cap">Cut two edges: the tree splits into three parts</div>
        </div>
        <div className="ov2322-s ov2322-s2">
          <svg viewBox="0 0 340 170" className="ov2322-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="80" className="ov2322-l"/><line x1="170" y1="25" x2="250" y2="80" className="ov2322-l"/><line x1="90" y1="80" x2="60" y2="140" className="ov2322-l"/><line x1="90" y1="80" x2="130" y2="140" className="ov2322-l"/><line x1="250" y1="80" x2="250" y2="140" className="ov2322-l"/><circle cx="170" cy="25" r="16" className="ov2322-b"/><text x="170" y="29" className="ov2322-t">0</text><circle cx="90" cy="80" r="16" className="ov2322-b"/><text x="90" y="84" className="ov2322-t">1</text><circle cx="250" cy="80" r="16" className="ov2322-b"/><text x="250" y="84" className="ov2322-t">2</text><circle cx="60" cy="140" r="16" className="ov2322-a"/><text x="60" y="144" className="ov2322-t">3</text><circle cx="130" cy="140" r="16" className="ov2322-a"/><text x="130" y="144" className="ov2322-t">4</text><circle cx="250" cy="140" r="16" className="ov2322-b"/><text x="250" y="144" className="ov2322-t">5</text></svg>
          <div className="ov2322-cap">Score is the largest part minus the smallest; the best pair of cuts is kept</div>
        </div>
      </div>
      <div className="ov2322-goal">Goal: removing two edges makes three parts; with subtree XORs known, each pair of cut edges is scored in constant time</div>
    </div>
  )
}
