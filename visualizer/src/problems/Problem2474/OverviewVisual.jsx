const css = `
.ov2474{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2474-title{font-size:0.9rem;color:var(--text-dim)}
.ov2474-stage{display:grid}
.ov2474-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2474-svg{width:100%;height:auto;max-height:190px}
.ov2474-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2474-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2474-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2474-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2474-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2474-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2474-f{fill:var(--primary)}
.ov2474-p{transform-box:fill-box;transform-origin:center;animation:ov2474-pulse 1.6s ease-in-out infinite}
.ov2474-m{animation:ov2474-mv 2s ease-in-out infinite}
.ov2474-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2474-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2474-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2474-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2474-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2474-s0{animation-name:ov2474-k0}
@keyframes ov2474-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2474-s1{animation-name:ov2474-k1}
@keyframes ov2474-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2474-s2{animation-name:ov2474-k2}
@media (prefers-reduced-motion: reduce){.ov2474-s{animation:none!important;opacity:0}.ov2474-s2{animation:none!important;opacity:1}.ov2474-m,.ov2474-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2474" role="img" aria-label="Customers With Strictly Increasing Purchases: SQL teaching model: total each customer per year, compare every year with the one before it, and keep customers whose totals keep rising">
      <style>{css}</style>
      <div className="ov2474-title">Customers With Strictly Increasing Purchases</div>
      <div className="ov2474-stage">
        <div className="ov2474-s ov2474-s0">
          <svg viewBox="0 0 340 170" className="ov2474-svg" role="presentation"><rect x="40" y="50" width="64" height="40" rx="6" className="ov2474-b"/><text x="72.0" y="75.0" className="ov2474-t">c1 5</text><text x="72.0" y="106" className="ov2474-d">2020</text><rect x="110" y="50" width="64" height="40" rx="6" className="ov2474-b"/><text x="142.0" y="75.0" className="ov2474-t">c1 8</text><text x="142.0" y="106" className="ov2474-d">2021</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2474-b"/><text x="212.0" y="75.0" className="ov2474-t">c2 9</text><text x="212.0" y="106" className="ov2474-d">2020</text><rect x="250" y="50" width="64" height="40" rx="6" className="ov2474-b"/><text x="282.0" y="75.0" className="ov2474-t">c2 4</text><text x="282.0" y="106" className="ov2474-d">2021</text></svg>
          <div className="ov2474-cap">Totals per customer and year (invented): c1 2020 5, 2021 8; c2 2020 9, 2021 4</div>
        </div>
        <div className="ov2474-s ov2474-s1">
          <svg viewBox="0 0 340 170" className="ov2474-svg" role="presentation"><rect x="90" y="50" width="104" height="40" rx="6" className="ov2474-h"/><text x="142.0" y="75.0" className="ov2474-t">c1 up</text><rect x="200" y="50" width="104" height="40" rx="6" className="ov2474-b"/><text x="252.0" y="75.0" className="ov2474-t">c2 down</text></svg>
          <div className="ov2474-cap">Compare each year with the previous year using LAG: c1 rises, c2 falls</div>
        </div>
        <div className="ov2474-s ov2474-s2">
          <svg viewBox="0 0 340 170" className="ov2474-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2474-a"/><text x="177.0" y="135.0" className="ov2474-t">c1</text><text x="170" y="160" className="ov2474-t">answer c1</text></svg>
          <div className="ov2474-cap">Keep customers whose totals keep rising: c1</div>
        </div>
      </div>
      <div className="ov2474-goal">Goal: SQL teaching model: total each customer per year, compare every year with the one before it, and keep customers whose totals keep rising</div>
    </div>
  )
}
