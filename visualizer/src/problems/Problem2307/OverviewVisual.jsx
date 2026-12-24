const css = `
.ov2307{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2307-title{font-size:0.9rem;color:var(--text-dim)}
.ov2307-stage{display:grid}
.ov2307-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2307-svg{width:100%;height:auto;max-height:190px}
.ov2307-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2307-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2307-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2307-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2307-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2307-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2307-f{fill:var(--primary)}
.ov2307-p{transform-box:fill-box;transform-origin:center;animation:ov2307-pulse 1.6s ease-in-out infinite}
.ov2307-m{animation:ov2307-mv 2s ease-in-out infinite}
.ov2307-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2307-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2307-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2307-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2307-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2307-s0{animation-name:ov2307-k0}
@keyframes ov2307-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2307-s1{animation-name:ov2307-k1}
@keyframes ov2307-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2307-s2{animation-name:ov2307-k2}
@keyframes ov2307-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2307-s3{animation-name:ov2307-k3}
@media (prefers-reduced-motion: reduce){.ov2307-s{animation:none!important;opacity:0}.ov2307-s3{animation:none!important;opacity:1}.ov2307-m,.ov2307-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2307" role="img" aria-label="Check for Contradictions in Equations: weighted union-find keeps each variable's ratio to its group root; a repeated pair whose ratio differs is a contradiction">
      <style>{css}</style>
      <div className="ov2307-title">Check for Contradictions in Equations</div>
      <div className="ov2307-stage">
        <div className="ov2307-s ov2307-s0">
          <svg viewBox="0 0 340 170" className="ov2307-svg" role="presentation"><text x="60" y="80" className="ov2307-t">a</text><line x1="80" y1="80" x2="150" y2="80" className="ov2307-a"/><text x="120" y="70" className="ov2307-d">x2</text><text x="170" y="80" className="ov2307-t">b</text><line x1="190" y1="80" x2="260" y2="80" className="ov2307-a"/><text x="230" y="70" className="ov2307-d">x3</text><text x="280" y="80" className="ov2307-t">c</text></svg>
          <div className="ov2307-cap">Equations: a / b = 2, b / c = 3</div>
        </div>
        <div className="ov2307-s ov2307-s1">
          <svg viewBox="0 0 340 170" className="ov2307-svg" role="presentation"><text x="170" y="40" className="ov2307-t">group: a = 6 c</text><text x="170" y="110" className="ov2307-d">a / c = 2 times 3 = 6</text></svg>
          <div className="ov2307-cap">Union a, b and b, c: group ratios are known</div>
        </div>
        <div className="ov2307-s ov2307-s2">
          <svg viewBox="0 0 340 170" className="ov2307-svg" role="presentation"><text x="170" y="40" className="ov2307-t">a / c = 5</text><text x="170" y="110" className="ov2307-d">5 is not 6, so it is a contradiction</text></svg>
          <div className="ov2307-cap">New equation a / c = 5 asks for a different ratio</div>
        </div>
        <div className="ov2307-s ov2307-s3">
          <svg viewBox="0 0 340 170" className="ov2307-svg" role="presentation"><text x="170" y="100" className="ov2307-t">contradiction found</text></svg>
          <div className="ov2307-cap">Answer: true, the equations contradict</div>
        </div>
      </div>
      <div className="ov2307-goal">Goal: weighted union-find keeps each variable's ratio to its group root; a repeated pair whose ratio differs is a contradiction</div>
    </div>
  )
}
