const css = `
.ov2333{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2333-title{font-size:0.9rem;color:var(--text-dim)}
.ov2333-stage{display:grid}
.ov2333-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2333-svg{width:100%;height:auto;max-height:190px}
.ov2333-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2333-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2333-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2333-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2333-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2333-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2333-f{fill:var(--primary)}
.ov2333-p{transform-box:fill-box;transform-origin:center;animation:ov2333-pulse 1.6s ease-in-out infinite}
.ov2333-m{animation:ov2333-mv 2s ease-in-out infinite}
.ov2333-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2333-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2333-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2333-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2333-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2333-s0{animation-name:ov2333-k0}
@keyframes ov2333-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2333-s1{animation-name:ov2333-k1}
@keyframes ov2333-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2333-s2{animation-name:ov2333-k2}
@media (prefers-reduced-motion: reduce){.ov2333-s{animation:none!important;opacity:0}.ov2333-s2{animation:none!important;opacity:1}.ov2333-m,.ov2333-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2333" role="img" aria-label="Minimum Sum of Squared Difference: spend the operations on the largest differences first, always lowering the current maximum">
      <style>{css}</style>
      <div className="ov2333-title">Minimum Sum of Squared Difference</div>
      <div className="ov2333-stage">
        <div className="ov2333-s ov2333-s0">
          <svg viewBox="0 0 340 170" className="ov2333-svg" role="presentation"><rect x="60" y="78" width="50" height="72" rx="3" className="ov2333-b"/><text x="85.0" y="73" className="ov2333-d">6</text><text x="85.0" y="164" className="ov2333-d">d1</text><rect x="126" y="102" width="50" height="48" rx="3" className="ov2333-b"/><text x="151.0" y="97" className="ov2333-d">4</text><text x="151.0" y="164" className="ov2333-d">d2</text><rect x="192" y="126" width="50" height="24" rx="3" className="ov2333-b"/><text x="217.0" y="121" className="ov2333-d">2</text><text x="217.0" y="164" className="ov2333-d">d3</text><line x1="54" y1="150" x2="258" y2="150" className="ov2333-l"/></svg>
          <div className="ov2333-cap">Differences 6, 4, 2 with 3 operations available</div>
        </div>
        <div className="ov2333-s ov2333-s1">
          <svg viewBox="0 0 340 170" className="ov2333-svg" role="presentation"><rect x="60" y="90" width="50" height="60" rx="3" className="ov2333-h"/><text x="85.0" y="85" className="ov2333-d">5</text><text x="85.0" y="164" className="ov2333-d">d1</text><rect x="126" y="102" width="50" height="48" rx="3" className="ov2333-b"/><text x="151.0" y="97" className="ov2333-d">4</text><text x="151.0" y="164" className="ov2333-d">d2</text><rect x="192" y="126" width="50" height="24" rx="3" className="ov2333-b"/><text x="217.0" y="121" className="ov2333-d">2</text><text x="217.0" y="164" className="ov2333-d">d3</text><line x1="54" y1="150" x2="258" y2="150" className="ov2333-l"/></svg>
          <div className="ov2333-cap">Each operation lowers the largest difference by 1</div>
        </div>
        <div className="ov2333-s ov2333-s2">
          <svg viewBox="0 0 340 170" className="ov2333-svg" role="presentation"><rect x="60" y="102" width="50" height="48" rx="3" className="ov2333-h"/><text x="85.0" y="97" className="ov2333-d">4</text><text x="85.0" y="164" className="ov2333-d">d1</text><rect x="126" y="102" width="50" height="48" rx="3" className="ov2333-h"/><text x="151.0" y="97" className="ov2333-d">4</text><text x="151.0" y="164" className="ov2333-d">d2</text><rect x="192" y="126" width="50" height="24" rx="3" className="ov2333-b"/><text x="217.0" y="121" className="ov2333-d">2</text><text x="217.0" y="164" className="ov2333-d">d3</text><line x1="54" y1="150" x2="258" y2="150" className="ov2333-l"/><text x="170" y="60" className="ov2333-t">sum of squares minimized</text></svg>
          <div className="ov2333-cap">After the budget is spent the differences are as even as possible; sum the squares</div>
        </div>
      </div>
      <div className="ov2333-goal">Goal: spend the operations on the largest differences first, always lowering the current maximum</div>
    </div>
  )
}
