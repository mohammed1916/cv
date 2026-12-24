const css = `
.ov2479{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2479-title{font-size:0.9rem;color:var(--text-dim)}
.ov2479-stage{display:grid}
.ov2479-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2479-svg{width:100%;height:auto;max-height:190px}
.ov2479-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2479-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2479-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2479-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2479-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2479-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2479-f{fill:var(--primary)}
.ov2479-p{transform-box:fill-box;transform-origin:center;animation:ov2479-pulse 1.6s ease-in-out infinite}
.ov2479-m{animation:ov2479-mv 2s ease-in-out infinite}
.ov2479-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2479-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2479-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2479-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2479-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2479-s0{animation-name:ov2479-k0}
@keyframes ov2479-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2479-s1{animation-name:ov2479-k1}
@keyframes ov2479-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2479-s2{animation-name:ov2479-k2}
@media (prefers-reduced-motion: reduce){.ov2479-s{animation:none!important;opacity:0}.ov2479-s2{animation:none!important;opacity:1}.ov2479-m,.ov2479-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2479" role="img" aria-label="Maximum XOR of Two Non-Overlapping Subtrees: compute subtree sums bottom-up, then keep the largest XOR over pairs of nodes that are not ancestor-related">
      <style>{css}</style>
      <div className="ov2479-title">Maximum XOR of Two Non-Overlapping Subtrees</div>
      <div className="ov2479-stage">
        <div className="ov2479-s ov2479-s0">
          <svg viewBox="0 0 340 170" className="ov2479-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2479-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2479-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2479-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2479-l"/><circle cx="170" cy="25" r="16" className="ov2479-b"/><text x="170" y="29" className="ov2479-t">9</text><circle cx="90" cy="85" r="16" className="ov2479-b"/><text x="90" y="89" className="ov2479-t">4</text><circle cx="250" cy="85" r="16" className="ov2479-b"/><text x="250" y="89" className="ov2479-t">3</text><circle cx="60" cy="145" r="16" className="ov2479-b"/><text x="60" y="149" className="ov2479-t">1</text><circle cx="130" cy="145" r="16" className="ov2479-b"/><text x="130" y="149" className="ov2479-t">2</text></svg>
          <div className="ov2479-cap">Tree with node values; subtree sums computed bottom-up</div>
        </div>
        <div className="ov2479-s ov2479-s1">
          <svg viewBox="0 0 340 170" className="ov2479-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2479-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2479-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2479-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2479-l"/><circle cx="170" cy="25" r="16" className="ov2479-b"/><text x="170" y="29" className="ov2479-t">9</text><circle cx="90" cy="85" r="16" className="ov2479-h"/><text x="90" y="89" className="ov2479-t">4</text><circle cx="250" cy="85" r="16" className="ov2479-h"/><text x="250" y="89" className="ov2479-t">3</text><circle cx="60" cy="145" r="16" className="ov2479-b"/><text x="60" y="149" className="ov2479-t">1</text><circle cx="130" cy="145" r="16" className="ov2479-b"/><text x="130" y="149" className="ov2479-t">2</text></svg>
          <div className="ov2479-cap">Subtree of 1 sums to 7; subtree of 2 sums to 3</div>
        </div>
        <div className="ov2479-s ov2479-s2">
          <svg viewBox="0 0 340 170" className="ov2479-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2479-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2479-l"/><line x1="90" y1="85" x2="60" y2="145" className="ov2479-l"/><line x1="90" y1="85" x2="130" y2="145" className="ov2479-l"/><circle cx="170" cy="25" r="16" className="ov2479-b"/><text x="170" y="29" className="ov2479-t">9</text><circle cx="90" cy="85" r="16" className="ov2479-a"/><text x="90" y="89" className="ov2479-t">4</text><circle cx="250" cy="85" r="16" className="ov2479-a"/><text x="250" y="89" className="ov2479-t">3</text><circle cx="60" cy="145" r="16" className="ov2479-b"/><text x="60" y="149" className="ov2479-t">1</text><circle cx="130" cy="145" r="16" className="ov2479-b"/><text x="130" y="149" className="ov2479-t">2</text><text x="170" y="165" className="ov2479-t">answer 4</text></svg>
          <div className="ov2479-cap">XOR of non-overlapping subtrees 7 and 3 gives the largest value, 4</div>
        </div>
      </div>
      <div className="ov2479-goal">Goal: compute subtree sums bottom-up, then keep the largest XOR over pairs of nodes that are not ancestor-related</div>
    </div>
  )
}
