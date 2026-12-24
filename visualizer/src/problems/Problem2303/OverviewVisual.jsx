const css = `
.ov2303{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2303-title{font-size:0.9rem;color:var(--text-dim)}
.ov2303-stage{display:grid}
.ov2303-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2303-svg{width:100%;height:auto;max-height:190px}
.ov2303-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2303-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2303-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2303-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2303-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2303-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2303-f{fill:var(--primary)}
.ov2303-p{transform-box:fill-box;transform-origin:center;animation:ov2303-pulse 1.6s ease-in-out infinite}
.ov2303-m{animation:ov2303-mv 2s ease-in-out infinite}
.ov2303-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2303-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2303-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2303-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2303-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2303-s0{animation-name:ov2303-k0}
@keyframes ov2303-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2303-s1{animation-name:ov2303-k1}
@keyframes ov2303-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2303-s2{animation-name:ov2303-k2}
@keyframes ov2303-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2303-s3{animation-name:ov2303-k3}
@media (prefers-reduced-motion: reduce){.ov2303-s{animation:none!important;opacity:0}.ov2303-s3{animation:none!important;opacity:1}.ov2303-m,.ov2303-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2303" role="img" aria-label="Calculate Amount Paid in Taxes: each bracket is charged only on the slice of income that falls inside it, and the slices are added together">
      <style>{css}</style>
      <div className="ov2303-title">Calculate Amount Paid in Taxes</div>
      <div className="ov2303-stage">
        <div className="ov2303-s ov2303-s0">
          <svg viewBox="0 0 340 170" className="ov2303-svg" role="presentation"><text x="170" y="40" className="ov2303-t">income 9</text><rect x="60" y="114" width="60" height="36" rx="3" className="ov2303-b"/><text x="90.0" y="109" className="ov2303-d">3</text><text x="90.0" y="164" className="ov2303-d">10%</text><rect x="130" y="102" width="60" height="48" rx="3" className="ov2303-b"/><text x="160.0" y="97" className="ov2303-d">4</text><text x="160.0" y="164" className="ov2303-d">20%</text><rect x="200" y="126" width="60" height="24" rx="3" className="ov2303-b"/><text x="230.0" y="121" className="ov2303-d">2</text><text x="230.0" y="164" className="ov2303-d">30%</text><line x1="54" y1="150" x2="270" y2="150" className="ov2303-l"/></svg>
          <div className="ov2303-cap">Income 9; brackets: first 3 at 10%, next 4 at 20%, the rest at 30%</div>
        </div>
        <div className="ov2303-s ov2303-s1">
          <svg viewBox="0 0 340 170" className="ov2303-svg" role="presentation"><rect x="60" y="114" width="60" height="36" rx="3" className="ov2303-h"/><text x="90.0" y="109" className="ov2303-d">3</text><text x="90.0" y="164" className="ov2303-d">10%</text><line x1="54" y1="150" x2="132" y2="150" className="ov2303-l"/><text x="200" y="90" className="ov2303-t">0.3</text></svg>
          <div className="ov2303-cap">Slice 1: 3 times 10% = 0.3</div>
        </div>
        <div className="ov2303-s ov2303-s2">
          <svg viewBox="0 0 340 170" className="ov2303-svg" role="presentation"><rect x="60" y="114" width="60" height="36" rx="3" className="ov2303-b"/><text x="90.0" y="109" className="ov2303-d">3</text><text x="90.0" y="164" className="ov2303-d">10%</text><rect x="130" y="102" width="60" height="48" rx="3" className="ov2303-h"/><text x="160.0" y="97" className="ov2303-d">4</text><text x="160.0" y="164" className="ov2303-d">20%</text><rect x="200" y="126" width="60" height="24" rx="3" className="ov2303-h"/><text x="230.0" y="121" className="ov2303-d">2</text><text x="230.0" y="164" className="ov2303-d">30%</text><line x1="54" y1="150" x2="270" y2="150" className="ov2303-l"/></svg>
          <div className="ov2303-cap">Slice 2: 4 times 20% = 0.8, slice 3: 2 times 30% = 0.6</div>
        </div>
        <div className="ov2303-s ov2303-s3">
          <svg viewBox="0 0 340 170" className="ov2303-svg" role="presentation"><text x="170" y="60" className="ov2303-t">tax = 1.7</text><rect x="60" y="114" width="60" height="36" rx="3" className="ov2303-b"/><text x="90.0" y="109" className="ov2303-d">3</text><rect x="130" y="102" width="60" height="48" rx="3" className="ov2303-b"/><text x="160.0" y="97" className="ov2303-d">4</text><rect x="200" y="126" width="60" height="24" rx="3" className="ov2303-b"/><text x="230.0" y="121" className="ov2303-d">2</text><line x1="54" y1="150" x2="270" y2="150" className="ov2303-l"/></svg>
          <div className="ov2303-cap">Total tax 0.3 + 0.8 + 0.6 = 1.7</div>
        </div>
      </div>
      <div className="ov2303-goal">Goal: each bracket is charged only on the slice of income that falls inside it, and the slices are added together</div>
    </div>
  )
}
