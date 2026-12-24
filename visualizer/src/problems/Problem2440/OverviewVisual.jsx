const css = `
.ov2440{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2440-title{font-size:0.9rem;color:var(--text-dim)}
.ov2440-stage{display:grid}
.ov2440-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2440-svg{width:100%;height:auto;max-height:190px}
.ov2440-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2440-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2440-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2440-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2440-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2440-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2440-f{fill:var(--primary)}
.ov2440-p{transform-box:fill-box;transform-origin:center;animation:ov2440-pulse 1.6s ease-in-out infinite}
.ov2440-m{animation:ov2440-mv 2s ease-in-out infinite}
.ov2440-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2440-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2440-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2440-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2440-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2440-s0{animation-name:ov2440-k0}
@keyframes ov2440-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2440-s1{animation-name:ov2440-k1}
@keyframes ov2440-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2440-s2{animation-name:ov2440-k2}
@media (prefers-reduced-motion: reduce){.ov2440-s{animation:none!important;opacity:0}.ov2440-s2{animation:none!important;opacity:1}.ov2440-m,.ov2440-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2440" role="img" aria-label="Create Components With Same Value: try each component count that divides the total, and test with a bottom-up pass that cuts a subtree as soon as it sums to the target">
      <style>{css}</style>
      <div className="ov2440-title">Create Components With Same Value</div>
      <div className="ov2440-stage">
        <div className="ov2440-s ov2440-s0">
          <svg viewBox="0 0 340 170" className="ov2440-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2440-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2440-l"/><line x1="90" y1="85" x2="90" y2="145" className="ov2440-l"/><line x1="250" y1="85" x2="250" y2="145" className="ov2440-l"/><circle cx="170" cy="25" r="16" className="ov2440-b"/><text x="170" y="29" className="ov2440-t">2</text><circle cx="90" cy="85" r="16" className="ov2440-b"/><text x="90" y="89" className="ov2440-t">2</text><circle cx="250" cy="85" r="16" className="ov2440-b"/><text x="250" y="89" className="ov2440-t">1</text><circle cx="90" cy="145" r="16" className="ov2440-b"/><text x="90" y="149" className="ov2440-t">2</text><circle cx="250" cy="145" r="16" className="ov2440-b"/><text x="250" y="149" className="ov2440-t">1</text></svg>
          <div className="ov2440-cap">A small tree with node values; total sum is 6</div>
        </div>
        <div className="ov2440-s ov2440-s1">
          <svg viewBox="0 0 340 170" className="ov2440-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2440-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2440-l"/><line x1="90" y1="85" x2="90" y2="145" className="ov2440-l"/><line x1="250" y1="85" x2="250" y2="145" className="ov2440-l"/><circle cx="170" cy="25" r="16" className="ov2440-b"/><text x="170" y="29" className="ov2440-t">2</text><circle cx="90" cy="85" r="16" className="ov2440-h"/><text x="90" y="89" className="ov2440-t">2</text><circle cx="250" cy="85" r="16" className="ov2440-b"/><text x="250" y="89" className="ov2440-t">1</text><circle cx="90" cy="145" r="16" className="ov2440-h"/><text x="90" y="149" className="ov2440-t">2</text><circle cx="250" cy="145" r="16" className="ov2440-b"/><text x="250" y="149" className="ov2440-t">1</text></svg>
          <div className="ov2440-cap">Try 3 components of value 2: cut edges where a subtree sums to 2</div>
        </div>
        <div className="ov2440-s ov2440-s2">
          <svg viewBox="0 0 340 170" className="ov2440-svg" role="presentation"><line x1="170" y1="25" x2="90" y2="85" className="ov2440-l"/><line x1="170" y1="25" x2="250" y2="85" className="ov2440-l"/><line x1="90" y1="85" x2="90" y2="145" className="ov2440-l"/><line x1="250" y1="85" x2="250" y2="145" className="ov2440-l"/><circle cx="170" cy="25" r="16" className="ov2440-b"/><text x="170" y="29" className="ov2440-t">2</text><circle cx="90" cy="85" r="16" className="ov2440-a"/><text x="90" y="89" className="ov2440-t">2</text><circle cx="250" cy="85" r="16" className="ov2440-b"/><text x="250" y="89" className="ov2440-t">1</text><circle cx="90" cy="145" r="16" className="ov2440-a"/><text x="90" y="149" className="ov2440-t">2</text><circle cx="250" cy="145" r="16" className="ov2440-b"/><text x="250" y="149" className="ov2440-t">1</text><text x="170" y="165" className="ov2440-t">answer 2</text></svg>
          <div className="ov2440-cap">Components all sum to 2: 3 components are possible, so the answer is 2 cuts</div>
        </div>
      </div>
      <div className="ov2440-goal">Goal: try each component count that divides the total, and test with a bottom-up pass that cuts a subtree as soon as it sums to the target</div>
    </div>
  )
}
