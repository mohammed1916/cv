const css = `
.ov2388{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2388-title{font-size:0.9rem;color:var(--text-dim)}
.ov2388-stage{display:grid}
.ov2388-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2388-svg{width:100%;height:auto;max-height:190px}
.ov2388-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2388-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2388-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2388-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2388-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2388-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2388-f{fill:var(--primary)}
.ov2388-p{transform-box:fill-box;transform-origin:center;animation:ov2388-pulse 1.6s ease-in-out infinite}
.ov2388-m{animation:ov2388-mv 2s ease-in-out infinite}
.ov2388-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2388-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2388-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2388-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2388-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2388-s0{animation-name:ov2388-k0}
@keyframes ov2388-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2388-s1{animation-name:ov2388-k1}
@keyframes ov2388-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2388-s2{animation-name:ov2388-k2}
@media (prefers-reduced-motion: reduce){.ov2388-s{animation:none!important;opacity:0}.ov2388-s2{animation:none!important;opacity:1}.ov2388-m,.ov2388-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2388" role="img" aria-label="Change Null Values in a Table to the Previous Value: walk the table in id order and fill each missing drink with the nearest earlier drink">
      <style>{css}</style>
      <div className="ov2388-title">Change Null Values in a Table to the Previous Value</div>
      <div className="ov2388-stage">
        <div className="ov2388-s ov2388-s0">
          <svg viewBox="0 0 340 170" className="ov2388-svg" role="presentation"><rect x="40" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="75.0" y="75.0" className="ov2388-t">1 coffee</text><rect x="116" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="151.0" y="75.0" className="ov2388-t">2 null</text><rect x="192" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="227.0" y="75.0" className="ov2388-t">3 null</text><rect x="268" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="303.0" y="75.0" className="ov2388-t">4 tea</text></svg>
          <div className="ov2388-cap">Rows by id: 1 coffee, 2 null, 3 null, 4 tea (invented)</div>
        </div>
        <div className="ov2388-s ov2388-s1">
          <svg viewBox="0 0 340 170" className="ov2388-svg" role="presentation"><rect x="40" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="75.0" y="75.0" className="ov2388-t">1 coffee</text><rect x="116" y="50" width="70" height="40" rx="6" className="ov2388-h"/><text x="151.0" y="75.0" className="ov2388-t">2 coffee</text><rect x="192" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="227.0" y="75.0" className="ov2388-t">3 null</text><rect x="268" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="303.0" y="75.0" className="ov2388-t">4 tea</text></svg>
          <div className="ov2388-cap">Fill row 2 with the drink above it: coffee</div>
        </div>
        <div className="ov2388-s ov2388-s2">
          <svg viewBox="0 0 340 170" className="ov2388-svg" role="presentation"><rect x="40" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="75.0" y="75.0" className="ov2388-t">1 coffee</text><rect x="116" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="151.0" y="75.0" className="ov2388-t">2 coffee</text><rect x="192" y="50" width="70" height="40" rx="6" className="ov2388-h"/><text x="227.0" y="75.0" className="ov2388-t">3 coffee</text><rect x="268" y="50" width="70" height="40" rx="6" className="ov2388-b"/><text x="303.0" y="75.0" className="ov2388-t">4 tea</text></svg>
          <div className="ov2388-cap">Row 3 copies row 2; row 4 keeps tea</div>
        </div>
      </div>
      <div className="ov2388-goal">Goal: walk the table in id order and fill each missing drink with the nearest earlier drink</div>
    </div>
  )
}
