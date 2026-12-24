const css = `
.ov2324{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2324-title{font-size:0.9rem;color:var(--text-dim)}
.ov2324-stage{display:grid}
.ov2324-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2324-svg{width:100%;height:auto;max-height:190px}
.ov2324-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2324-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2324-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2324-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2324-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2324-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2324-f{fill:var(--primary)}
.ov2324-p{transform-box:fill-box;transform-origin:center;animation:ov2324-pulse 1.6s ease-in-out infinite}
.ov2324-m{animation:ov2324-mv 2s ease-in-out infinite}
.ov2324-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2324-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2324-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2324-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2324-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2324-s0{animation-name:ov2324-k0}
@keyframes ov2324-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2324-s1{animation-name:ov2324-k1}
@keyframes ov2324-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2324-s2{animation-name:ov2324-k2}
@media (prefers-reduced-motion: reduce){.ov2324-s{animation:none!important;opacity:0}.ov2324-s2{animation:none!important;opacity:1}.ov2324-m,.ov2324-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2324" role="img" aria-label="Product Sales Analysis IV: price each sale, total spending per user and product, and keep each user's top product(s)">
      <style>{css}</style>
      <div className="ov2324-title">Product Sales Analysis IV</div>
      <div className="ov2324-stage">
        <div className="ov2324-s ov2324-s0">
          <svg viewBox="0 0 340 170" className="ov2324-svg" role="presentation"><rect x="10" y="50" width="102" height="40" rx="6" className="ov2324-b"/><text x="61.0" y="75.0" className="ov2324-t">u1 p1 2x5</text><rect x="118" y="50" width="102" height="40" rx="6" className="ov2324-b"/><text x="169.0" y="75.0" className="ov2324-t">u1 p2 1x9</text><rect x="226" y="50" width="102" height="40" rx="6" className="ov2324-b"/><text x="277.0" y="75.0" className="ov2324-t">u2 p1 3x5</text></svg>
          <div className="ov2324-cap">Sales rows (user, product, quantity, price), invented</div>
        </div>
        <div className="ov2324-s ov2324-s1">
          <svg viewBox="0 0 340 170" className="ov2324-svg" role="presentation"><rect x="10" y="50" width="102" height="40" rx="6" className="ov2324-h"/><text x="61.0" y="75.0" className="ov2324-t">u1 p1 10</text><rect x="118" y="50" width="102" height="40" rx="6" className="ov2324-h"/><text x="169.0" y="75.0" className="ov2324-t">u1 p2 9</text><rect x="226" y="50" width="102" height="40" rx="6" className="ov2324-h"/><text x="277.0" y="75.0" className="ov2324-t">u2 p1 15</text></svg>
          <div className="ov2324-cap">Total per user and product: u1 p1 10, u1 p2 9, u2 p1 15</div>
        </div>
        <div className="ov2324-s ov2324-s2">
          <svg viewBox="0 0 340 170" className="ov2324-svg" role="presentation"><rect x="80" y="100" width="102" height="40" rx="6" className="ov2324-h"/><text x="131.0" y="125.0" className="ov2324-t">u1 p1</text><rect x="188" y="100" width="102" height="40" rx="6" className="ov2324-h"/><text x="239.0" y="125.0" className="ov2324-t">u2 p1</text></svg>
          <div className="ov2324-cap">Top product for each user: u1 keeps p1, u2 keeps p1</div>
        </div>
      </div>
      <div className="ov2324-goal">Goal: price each sale, total spending per user and product, and keep each user's top product(s)</div>
    </div>
  )
}
