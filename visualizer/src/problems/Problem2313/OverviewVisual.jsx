const css = `
.ov2313{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2313-title{font-size:0.9rem;color:var(--text-dim)}
.ov2313-stage{display:grid}
.ov2313-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2313-svg{width:100%;height:auto;max-height:190px}
.ov2313-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2313-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2313-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2313-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2313-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2313-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2313-f{fill:var(--primary)}
.ov2313-p{transform-box:fill-box;transform-origin:center;animation:ov2313-pulse 1.6s ease-in-out infinite}
.ov2313-m{animation:ov2313-mv 2s ease-in-out infinite}
.ov2313-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2313-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2313-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2313-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2313-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2313-s0{animation-name:ov2313-k0}
@keyframes ov2313-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2313-s1{animation-name:ov2313-k1}
@keyframes ov2313-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2313-s2{animation-name:ov2313-k2}
@media (prefers-reduced-motion: reduce){.ov2313-s{animation:none!important;opacity:0}.ov2313-s2{animation:none!important;opacity:1}.ov2313-m,.ov2313-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2313" role="img" aria-label="Minimum Flips in Binary Tree to Get Result: each node keeps the cost of making it true and the cost of making it false, combined bottom-up over its children">
      <style>{css}</style>
      <div className="ov2313-title">Minimum Flips in Binary Tree to Get Result</div>
      <div className="ov2313-stage">
        <div className="ov2313-s ov2313-s0">
          <svg viewBox="0 0 340 170" className="ov2313-svg" role="presentation"><line x1="170" y1="30" x2="100" y2="90" className="ov2313-l"/><line x1="170" y1="30" x2="240" y2="90" className="ov2313-l"/><line x1="100" y1="90" x2="60" y2="150" className="ov2313-l"/><line x1="100" y1="90" x2="140" y2="150" className="ov2313-l"/><circle cx="170" cy="30" r="16" className="ov2313-h"/><text x="170" y="34" className="ov2313-t">AND</text><circle cx="100" cy="90" r="16" className="ov2313-b"/><text x="100" y="94" className="ov2313-t">OR</text><circle cx="240" cy="90" r="16" className="ov2313-b"/><text x="240" y="94" className="ov2313-t">1</text><circle cx="60" cy="150" r="16" className="ov2313-b"/><text x="60" y="154" className="ov2313-t">1</text><circle cx="140" cy="150" r="16" className="ov2313-b"/><text x="140" y="154" className="ov2313-t">0</text><circle cx="240" cy="150" r="16" className="ov2313-b"/><text x="240" y="154" className="ov2313-t"></text></svg>
          <div className="ov2313-cap">Leaves 1 and 0 under an OR node; the root is an AND with a leaf 1</div>
        </div>
        <div className="ov2313-s ov2313-s1">
          <svg viewBox="0 0 340 170" className="ov2313-svg" role="presentation"><line x1="170" y1="30" x2="100" y2="90" className="ov2313-l"/><line x1="170" y1="30" x2="240" y2="90" className="ov2313-l"/><line x1="100" y1="90" x2="60" y2="150" className="ov2313-l"/><line x1="100" y1="90" x2="140" y2="150" className="ov2313-l"/><circle cx="170" cy="30" r="16" className="ov2313-b"/><text x="170" y="34" className="ov2313-t">AND</text><circle cx="100" cy="90" r="16" className="ov2313-h"/><text x="100" y="94" className="ov2313-t">OR</text><circle cx="240" cy="90" r="16" className="ov2313-b"/><text x="240" y="94" className="ov2313-t">1</text><circle cx="60" cy="150" r="16" className="ov2313-b"/><text x="60" y="154" className="ov2313-t">1</text><circle cx="140" cy="150" r="16" className="ov2313-h"/><text x="140" y="154" className="ov2313-t">0</text></svg>
          <div className="ov2313-cap">Leaf costs: a leaf already holding the wanted value costs 0, the other costs 1</div>
        </div>
        <div className="ov2313-s ov2313-s2">
          <svg viewBox="0 0 340 170" className="ov2313-svg" role="presentation"><line x1="170" y1="30" x2="100" y2="90" className="ov2313-l"/><line x1="170" y1="30" x2="240" y2="90" className="ov2313-l"/><line x1="100" y1="90" x2="60" y2="150" className="ov2313-l"/><line x1="100" y1="90" x2="140" y2="150" className="ov2313-l"/><circle cx="170" cy="30" r="16" className="ov2313-b"/><text x="170" y="34" className="ov2313-t">AND</text><circle cx="100" cy="90" r="16" className="ov2313-a"/><text x="100" y="94" className="ov2313-t">OR</text><circle cx="240" cy="90" r="16" className="ov2313-b"/><text x="240" y="94" className="ov2313-t">1</text><circle cx="60" cy="150" r="16" className="ov2313-b"/><text x="60" y="154" className="ov2313-t">1</text><circle cx="140" cy="150" r="16" className="ov2313-a"/><text x="140" y="154" className="ov2313-t">0</text><text x="170" y="170" className="ov2313-t">root result costs 1 flip</text></svg>
          <div className="ov2313-cap">OR node: flip one child to get the target, the cheapest pair is chosen</div>
        </div>
      </div>
      <div className="ov2313-goal">Goal: each node keeps the cost of making it true and the cost of making it false, combined bottom-up over its children</div>
    </div>
  )
}
