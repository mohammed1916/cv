const css = `
.ov2372{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2372-title{font-size:0.9rem;color:var(--text-dim)}
.ov2372-stage{display:grid}
.ov2372-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2372-svg{width:100%;height:auto;max-height:190px}
.ov2372-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2372-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2372-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2372-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2372-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2372-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2372-f{fill:var(--primary)}
.ov2372-p{transform-box:fill-box;transform-origin:center;animation:ov2372-pulse 1.6s ease-in-out infinite}
.ov2372-m{animation:ov2372-mv 2s ease-in-out infinite}
.ov2372-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2372-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2372-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2372-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2372-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2372-s0{animation-name:ov2372-k0}
@keyframes ov2372-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2372-s1{animation-name:ov2372-k1}
@keyframes ov2372-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2372-s2{animation-name:ov2372-k2}
@media (prefers-reduced-motion: reduce){.ov2372-s{animation:none!important;opacity:0}.ov2372-s2{animation:none!important;opacity:1}.ov2372-m,.ov2372-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2372" role="img" aria-label="Calculate the Influence of Each Salesperson: total the sales made through each salesperson's customers, keeping salespeople with no sales at zero">
      <style>{css}</style>
      <div className="ov2372-title">Calculate the Influence of Each Salesperson</div>
      <div className="ov2372-stage">
        <div className="ov2372-s ov2372-s0">
          <svg viewBox="0 0 340 170" className="ov2372-svg" role="presentation"><rect x="90" y="50" width="64" height="40" rx="6" className="ov2372-b"/><text x="122.0" y="75.0" className="ov2372-t">Ann</text><rect x="160" y="50" width="64" height="40" rx="6" className="ov2372-b"/><text x="192.0" y="75.0" className="ov2372-t">Bo</text><rect x="230" y="50" width="64" height="40" rx="6" className="ov2372-b"/><text x="262.0" y="75.0" className="ov2372-t">Cy</text><text x="170" y="120" className="ov2372-d">sales join via customer</text></svg>
          <div className="ov2372-cap">Customers link to salespeople; sales are linked to customers</div>
        </div>
        <div className="ov2372-s ov2372-s1">
          <svg viewBox="0 0 340 170" className="ov2372-svg" role="presentation"><rect x="90" y="50" width="64" height="40" rx="6" className="ov2372-h"/><text x="122.0" y="75.0" className="ov2372-t">Ann 50</text><rect x="160" y="50" width="64" height="40" rx="6" className="ov2372-b"/><text x="192.0" y="75.0" className="ov2372-t">Bo 0</text><rect x="230" y="50" width="64" height="40" rx="6" className="ov2372-b"/><text x="262.0" y="75.0" className="ov2372-t">Cy 0</text></svg>
          <div className="ov2372-cap">Sales from Ann's customers: 40 and 10</div>
        </div>
        <div className="ov2372-s ov2372-s2">
          <svg viewBox="0 0 340 170" className="ov2372-svg" role="presentation"><rect x="90" y="50" width="64" height="40" rx="6" className="ov2372-b"/><text x="122.0" y="75.0" className="ov2372-t">50</text><text x="122.0" y="106" className="ov2372-d">Ann</text><rect x="160" y="50" width="64" height="40" rx="6" className="ov2372-b"/><text x="192.0" y="75.0" className="ov2372-t">0</text><text x="192.0" y="106" className="ov2372-d">Bo</text><rect x="230" y="50" width="64" height="40" rx="6" className="ov2372-b"/><text x="262.0" y="75.0" className="ov2372-t">0</text><text x="262.0" y="106" className="ov2372-d">Cy</text></svg>
          <div className="ov2372-cap">Final totals: Ann 50, Bo 0 (kept), Cy 0 (kept)</div>
        </div>
      </div>
      <div className="ov2372-goal">Goal: total the sales made through each salesperson's customers, keeping salespeople with no sales at zero</div>
    </div>
  )
}
