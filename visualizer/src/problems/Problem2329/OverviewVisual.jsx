const css = `
.ov2329{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2329-title{font-size:0.9rem;color:var(--text-dim)}
.ov2329-stage{display:grid}
.ov2329-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2329-svg{width:100%;height:auto;max-height:190px}
.ov2329-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2329-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2329-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2329-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2329-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2329-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2329-f{fill:var(--primary)}
.ov2329-p{transform-box:fill-box;transform-origin:center;animation:ov2329-pulse 1.6s ease-in-out infinite}
.ov2329-m{animation:ov2329-mv 2s ease-in-out infinite}
.ov2329-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2329-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2329-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2329-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2329-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2329-s0{animation-name:ov2329-k0}
@keyframes ov2329-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2329-s1{animation-name:ov2329-k1}
@keyframes ov2329-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2329-s2{animation-name:ov2329-k2}
@media (prefers-reduced-motion: reduce){.ov2329-s{animation:none!important;opacity:0}.ov2329-s2{animation:none!important;opacity:1}.ov2329-m,.ov2329-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2329" role="img" aria-label="Product Sales Analysis V: total each user's spending from quantity times price, then rank users by that total">
      <style>{css}</style>
      <div className="ov2329-title">Product Sales Analysis V</div>
      <div className="ov2329-stage">
        <div className="ov2329-s ov2329-s0">
          <svg viewBox="0 0 340 170" className="ov2329-svg" role="presentation"><rect x="40" y="50" width="86" height="40" rx="6" className="ov2329-b"/><text x="83.0" y="75.0" className="ov2329-t">u1 2x5</text><rect x="132" y="50" width="86" height="40" rx="6" className="ov2329-b"/><text x="175.0" y="75.0" className="ov2329-t">u2 1x12</text><rect x="224" y="50" width="86" height="40" rx="6" className="ov2329-b"/><text x="267.0" y="75.0" className="ov2329-t">u1 1x4</text></svg>
          <div className="ov2329-cap">Sales lines: user, quantity, price (invented)</div>
        </div>
        <div className="ov2329-s ov2329-s1">
          <svg viewBox="0 0 340 170" className="ov2329-svg" role="presentation"><rect x="40" y="50" width="86" height="40" rx="6" className="ov2329-h"/><text x="83.0" y="75.0" className="ov2329-t">u1 10</text><rect x="132" y="50" width="86" height="40" rx="6" className="ov2329-h"/><text x="175.0" y="75.0" className="ov2329-t">u2 12</text><rect x="224" y="50" width="86" height="40" rx="6" className="ov2329-h"/><text x="267.0" y="75.0" className="ov2329-t">u1 4</text></svg>
          <div className="ov2329-cap">Spending per line: 2 times 5, 1 times 12, 1 times 4</div>
        </div>
        <div className="ov2329-s ov2329-s2">
          <svg viewBox="0 0 340 170" className="ov2329-svg" role="presentation"><rect x="100" y="100" width="94" height="40" rx="6" className="ov2329-h"/><text x="147.0" y="125.0" className="ov2329-t">u1 14</text><rect x="200" y="100" width="94" height="40" rx="6" className="ov2329-b"/><text x="247.0" y="125.0" className="ov2329-t">u2 12</text></svg>
          <div className="ov2329-cap">Totals: u1 14 and u2 12, so u1 ranks first</div>
        </div>
      </div>
      <div className="ov2329-goal">Goal: total each user's spending from quantity times price, then rank users by that total</div>
    </div>
  )
}
