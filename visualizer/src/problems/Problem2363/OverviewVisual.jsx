const css = `
.ov2363{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2363-title{font-size:0.9rem;color:var(--text-dim)}
.ov2363-stage{display:grid}
.ov2363-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2363-svg{width:100%;height:auto;max-height:190px}
.ov2363-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2363-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2363-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2363-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2363-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2363-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2363-f{fill:var(--primary)}
.ov2363-p{transform-box:fill-box;transform-origin:center;animation:ov2363-pulse 1.6s ease-in-out infinite}
.ov2363-m{animation:ov2363-mv 2s ease-in-out infinite}
.ov2363-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2363-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2363-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2363-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2363-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2363-s0{animation-name:ov2363-k0}
@keyframes ov2363-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2363-s1{animation-name:ov2363-k1}
@keyframes ov2363-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2363-s2{animation-name:ov2363-k2}
@media (prefers-reduced-motion: reduce){.ov2363-s{animation:none!important;opacity:0}.ov2363-s2{animation:none!important;opacity:1}.ov2363-m,.ov2363-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2363" role="img" aria-label="Merge Similar Items: add every item weight into a map keyed by value, then read the totals back in increasing value order">
      <style>{css}</style>
      <div className="ov2363-title">Merge Similar Items</div>
      <div className="ov2363-stage">
        <div className="ov2363-s ov2363-s0">
          <svg viewBox="0 0 340 170" className="ov2363-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2363-b"/><text x="112.0" y="75.0" className="ov2363-t">1:2</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2363-b"/><text x="182.0" y="75.0" className="ov2363-t">3:4</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2363-b"/><text x="252.0" y="75.0" className="ov2363-t">1:3</text></svg>
          <div className="ov2363-cap">Items (value, weight): (1,2), (3,4), (1,3)</div>
        </div>
        <div className="ov2363-s ov2363-s1">
          <svg viewBox="0 0 340 170" className="ov2363-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2363-h"/><text x="147.0" y="75.0" className="ov2363-t">1: 5</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2363-h"/><text x="247.0" y="75.0" className="ov2363-t">3: 4</text></svg>
          <div className="ov2363-cap">Map adds weights: value 1 gets 2 + 3 = 5, value 3 gets 4</div>
        </div>
        <div className="ov2363-s ov2363-s2">
          <svg viewBox="0 0 340 170" className="ov2363-svg" role="presentation"><rect x="100" y="100" width="94" height="40" rx="6" className="ov2363-a"/><text x="147.0" y="125.0" className="ov2363-t">1, 5</text><rect x="200" y="100" width="94" height="40" rx="6" className="ov2363-a"/><text x="247.0" y="125.0" className="ov2363-t">3, 4</text></svg>
          <div className="ov2363-cap">Read back in increasing value order: [1, 5] and [3, 4]</div>
        </div>
      </div>
      <div className="ov2363-goal">Goal: add every item weight into a map keyed by value, then read the totals back in increasing value order</div>
    </div>
  )
}
