const css = `
.ov2415{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2415-title{font-size:0.9rem;color:var(--text-dim)}
.ov2415-stage{display:grid}
.ov2415-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2415-svg{width:100%;height:auto;max-height:190px}
.ov2415-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2415-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2415-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2415-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2415-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2415-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2415-f{fill:var(--primary)}
.ov2415-p{transform-box:fill-box;transform-origin:center;animation:ov2415-pulse 1.6s ease-in-out infinite}
.ov2415-m{animation:ov2415-mv 2s ease-in-out infinite}
.ov2415-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2415-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2415-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2415-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2415-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2415-s0{animation-name:ov2415-k0}
@keyframes ov2415-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2415-s1{animation-name:ov2415-k1}
@keyframes ov2415-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2415-s2{animation-name:ov2415-k2}
@media (prefers-reduced-motion: reduce){.ov2415-s{animation:none!important;opacity:0}.ov2415-s2{animation:none!important;opacity:1}.ov2415-m,.ov2415-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2415" role="img" aria-label="Reverse Odd Levels of Binary Tree: reverse the node values on every odd level of a perfect binary tree, working on each level as a contiguous slice">
      <style>{css}</style>
      <div className="ov2415-title">Reverse Odd Levels of Binary Tree</div>
      <div className="ov2415-stage">
        <div className="ov2415-s ov2415-s0">
          <svg viewBox="0 0 340 170" className="ov2415-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2415-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2415-l"/><line x1="90" y1="85" x2="50" y2="150" className="ov2415-l"/><line x1="90" y1="85" x2="130" y2="150" className="ov2415-l"/><line x1="250" y1="85" x2="210" y2="150" className="ov2415-l"/><line x1="250" y1="85" x2="290" y2="150" className="ov2415-l"/><circle cx="170" cy="25" r="16" className="ov2415-b"/><text x="170" y="29" className="ov2415-t">1</text><circle cx="90" cy="85" r="16" className="ov2415-b"/><text x="90" y="89" className="ov2415-t">2</text><circle cx="250" cy="85" r="16" className="ov2415-b"/><text x="250" y="89" className="ov2415-t">3</text><circle cx="50" cy="150" r="16" className="ov2415-b"/><text x="50" y="154" className="ov2415-t">4</text><circle cx="130" cy="150" r="16" className="ov2415-b"/><text x="130" y="154" className="ov2415-t">5</text><circle cx="210" cy="150" r="16" className="ov2415-b"/><text x="210" y="154" className="ov2415-t">6</text><circle cx="290" cy="150" r="16" className="ov2415-b"/><text x="290" y="154" className="ov2415-t">7</text></svg>
          <div className="ov2415-cap">A perfect tree: level 1 has 2 nodes, level 2 has 4</div>
        </div>
        <div className="ov2415-s ov2415-s1">
          <svg viewBox="0 0 340 170" className="ov2415-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2415-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2415-l"/><line x1="90" y1="85" x2="50" y2="150" className="ov2415-l"/><line x1="90" y1="85" x2="130" y2="150" className="ov2415-l"/><line x1="250" y1="85" x2="210" y2="150" className="ov2415-l"/><line x1="250" y1="85" x2="290" y2="150" className="ov2415-l"/><circle cx="170" cy="25" r="16" className="ov2415-b"/><text x="170" y="29" className="ov2415-t">1</text><circle cx="90" cy="85" r="16" className="ov2415-h"/><text x="90" y="89" className="ov2415-t">3</text><circle cx="250" cy="85" r="16" className="ov2415-h"/><text x="250" y="89" className="ov2415-t">2</text><circle cx="50" cy="150" r="16" className="ov2415-b"/><text x="50" y="154" className="ov2415-t">4</text><circle cx="130" cy="150" r="16" className="ov2415-b"/><text x="130" y="154" className="ov2415-t">5</text><circle cx="210" cy="150" r="16" className="ov2415-b"/><text x="210" y="154" className="ov2415-t">6</text><circle cx="290" cy="150" r="16" className="ov2415-b"/><text x="290" y="154" className="ov2415-t">7</text></svg>
          <div className="ov2415-cap">Level 1 (odd) reversed: the two values swap places</div>
        </div>
        <div className="ov2415-s ov2415-s2">
          <svg viewBox="0 0 340 170" className="ov2415-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2415-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2415-l"/><line x1="90" y1="85" x2="50" y2="150" className="ov2415-l"/><line x1="90" y1="85" x2="130" y2="150" className="ov2415-l"/><line x1="250" y1="85" x2="210" y2="150" className="ov2415-l"/><line x1="250" y1="85" x2="290" y2="150" className="ov2415-l"/><circle cx="170" cy="25" r="16" className="ov2415-b"/><text x="170" y="29" className="ov2415-t">1</text><circle cx="90" cy="85" r="16" className="ov2415-a"/><text x="90" y="89" className="ov2415-t">3</text><circle cx="250" cy="85" r="16" className="ov2415-a"/><text x="250" y="89" className="ov2415-t">2</text><circle cx="50" cy="150" r="16" className="ov2415-b"/><text x="50" y="154" className="ov2415-t">4</text><circle cx="130" cy="150" r="16" className="ov2415-b"/><text x="130" y="154" className="ov2415-t">5</text><circle cx="210" cy="150" r="16" className="ov2415-b"/><text x="210" y="154" className="ov2415-t">6</text><circle cx="290" cy="150" r="16" className="ov2415-b"/><text x="290" y="154" className="ov2415-t">7</text></svg>
          <div className="ov2415-cap">Leaves stay on even levels; the odd level swapped its values</div>
        </div>
      </div>
      <div className="ov2415-goal">Goal: reverse the node values on every odd level of a perfect binary tree, working on each level as a contiguous slice</div>
    </div>
  )
}
