const css = `
.ov2431{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2431-title{font-size:0.9rem;color:var(--text-dim)}
.ov2431-stage{display:grid}
.ov2431-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2431-svg{width:100%;height:auto;max-height:190px}
.ov2431-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2431-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2431-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2431-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2431-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2431-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2431-f{fill:var(--primary)}
.ov2431-p{transform-box:fill-box;transform-origin:center;animation:ov2431-pulse 1.6s ease-in-out infinite}
.ov2431-m{animation:ov2431-mv 2s ease-in-out infinite}
.ov2431-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2431-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2431-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2431-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2431-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2431-s0{animation-name:ov2431-k0}
@keyframes ov2431-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2431-s1{animation-name:ov2431-k1}
@keyframes ov2431-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2431-s2{animation-name:ov2431-k2}
@media (prefers-reduced-motion: reduce){.ov2431-s{animation:none!important;opacity:0}.ov2431-s2{animation:none!important;opacity:1}.ov2431-m,.ov2431-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2431" role="img" aria-label="Maximize Total Tastiness of Purchased Fruits: a two-constraint knapsack: each fruit is bought at full price or with a coupon that halves it, tracked by coupons used and money spent">
      <style>{css}</style>
      <div className="ov2431-title">Maximize Total Tastiness of Purchased Fruits</div>
      <div className="ov2431-stage">
        <div className="ov2431-s ov2431-s0">
          <svg viewBox="0 0 340 170" className="ov2431-svg" role="presentation"><rect x="100" y="50" width="64" height="40" rx="6" className="ov2431-b"/><text x="132.0" y="75.0" className="ov2431-t">f1</text><rect x="170" y="50" width="64" height="40" rx="6" className="ov2431-b"/><text x="202.0" y="75.0" className="ov2431-t">f2</text><rect x="240" y="50" width="64" height="40" rx="6" className="ov2431-b"/><text x="272.0" y="75.0" className="ov2431-t">f3</text></svg>
          <div className="ov2431-cap">Fruits with price and tastiness; budget and coupon count are limits</div>
        </div>
        <div className="ov2431-s ov2431-s1">
          <svg viewBox="0 0 340 170" className="ov2431-svg" role="presentation"><rect x="100" y="50" width="64" height="40" rx="6" className="ov2431-h"/><text x="132.0" y="75.0" className="ov2431-t">f1</text><rect x="170" y="50" width="64" height="40" rx="6" className="ov2431-h"/><text x="202.0" y="75.0" className="ov2431-t">f2</text><text x="170" y="130" className="ov2431-d">state: money and coupons</text></svg>
          <div className="ov2431-cap">Buy f2 at half price with a coupon, f1 at full price</div>
        </div>
        <div className="ov2431-s ov2431-s2">
          <svg viewBox="0 0 340 170" className="ov2431-svg" role="presentation"><rect x="130" y="100" width="74" height="40" rx="6" className="ov2431-a"/><text x="167.0" y="125.0" className="ov2431-t">best</text><text x="170" y="160" className="ov2431-t">answer best taste</text></svg>
          <div className="ov2431-cap">Table over (money, coupons) keeps the best total taste</div>
        </div>
      </div>
      <div className="ov2431-goal">Goal: a two-constraint knapsack: each fruit is bought at full price or with a coupon that halves it, tracked by coupons used and money spent</div>
    </div>
  )
}
