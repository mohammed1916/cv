const css = `
.ov2412{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2412-title{font-size:0.9rem;color:var(--text-dim)}
.ov2412-stage{display:grid}
.ov2412-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2412-svg{width:100%;height:auto;max-height:190px}
.ov2412-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2412-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2412-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2412-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2412-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2412-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2412-f{fill:var(--primary)}
.ov2412-p{transform-box:fill-box;transform-origin:center;animation:ov2412-pulse 1.6s ease-in-out infinite}
.ov2412-m{animation:ov2412-mv 2s ease-in-out infinite}
.ov2412-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2412-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2412-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2412-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2412-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2412-s0{animation-name:ov2412-k0}
@keyframes ov2412-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2412-s1{animation-name:ov2412-k1}
@keyframes ov2412-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2412-s2{animation-name:ov2412-k2}
@media (prefers-reduced-motion: reduce){.ov2412-s{animation:none!important;opacity:0}.ov2412-s2{animation:none!important;opacity:1}.ov2412-m,.ov2412-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2412" role="img" aria-label="Minimum Money Required Before Transactions: money must cover the worst order, so each transaction is tried as the last one with every other loss paid first">
      <style>{css}</style>
      <div className="ov2412-title">Minimum Money Required Before Transactions</div>
      <div className="ov2412-stage">
        <div className="ov2412-s ov2412-s0">
          <svg viewBox="0 0 340 170" className="ov2412-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2412-b"/><text x="112.0" y="75.0" className="ov2412-t">5 / 2</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2412-b"/><text x="182.0" y="75.0" className="ov2412-t">4 / 6</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2412-b"/><text x="252.0" y="75.0" className="ov2412-t">3 / 1</text></svg>
          <div className="ov2412-cap">Transactions as (cost, cashback): (5,2), (4,6), (3,1)</div>
        </div>
        <div className="ov2412-s ov2412-s1">
          <svg viewBox="0 0 340 170" className="ov2412-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2412-b"/><text x="112.0" y="75.0" className="ov2412-t">3</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2412-b"/><text x="182.0" y="75.0" className="ov2412-t">-2</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2412-b"/><text x="252.0" y="75.0" className="ov2412-t">2</text><text x="170" y="130" className="ov2412-d">gains reduce what you need</text></svg>
          <div className="ov2412-cap">Losses are cost minus cashback: 3, -2, 2</div>
        </div>
        <div className="ov2412-s ov2412-s2">
          <svg viewBox="0 0 340 170" className="ov2412-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2412-h"/><text x="112.0" y="75.0" className="ov2412-t">5</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2412-b"/><text x="182.0" y="75.0" className="ov2412-t">4</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2412-b"/><text x="252.0" y="75.0" className="ov2412-t">3</text><text x="170" y="160" className="ov2412-t">answer 5</text></svg>
          <div className="ov2412-cap">Put the worst loss in the front of the sum: answer 5 money needed</div>
        </div>
      </div>
      <div className="ov2412-goal">Goal: money must cover the worst order, so each transaction is tried as the last one with every other loss paid first</div>
    </div>
  )
}
