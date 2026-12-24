const css = `
.ov2362{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2362-title{font-size:0.9rem;color:var(--text-dim)}
.ov2362-stage{display:grid}
.ov2362-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2362-svg{width:100%;height:auto;max-height:190px}
.ov2362-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2362-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2362-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2362-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2362-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2362-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2362-f{fill:var(--primary)}
.ov2362-p{transform-box:fill-box;transform-origin:center;animation:ov2362-pulse 1.6s ease-in-out infinite}
.ov2362-m{animation:ov2362-mv 2s ease-in-out infinite}
.ov2362-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2362-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2362-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2362-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2362-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2362-s0{animation-name:ov2362-k0}
@keyframes ov2362-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2362-s1{animation-name:ov2362-k1}
@keyframes ov2362-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2362-s2{animation-name:ov2362-k2}
@media (prefers-reduced-motion: reduce){.ov2362-s{animation:none!important;opacity:0}.ov2362-s2{animation:none!important;opacity:1}.ov2362-m,.ov2362-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2362" role="img" aria-label="Generate the Invoice: find the invoice with the largest total, breaking ties by the smaller invoice ID, and list its lines">
      <style>{css}</style>
      <div className="ov2362-title">Generate the Invoice</div>
      <div className="ov2362-stage">
        <div className="ov2362-s ov2362-s0">
          <svg viewBox="0 0 340 170" className="ov2362-svg" role="presentation"><rect x="70" y="50" width="74" height="40" rx="6" className="ov2362-b"/><text x="107.0" y="75.0" className="ov2362-t">3: 40</text><rect x="150" y="50" width="74" height="40" rx="6" className="ov2362-b"/><text x="187.0" y="75.0" className="ov2362-t">7: 55</text><rect x="230" y="50" width="74" height="40" rx="6" className="ov2362-b"/><text x="267.0" y="75.0" className="ov2362-t">9: 55</text></svg>
          <div className="ov2362-cap">Invoices (invented): 3 total 40, 7 total 55, 9 total 55</div>
        </div>
        <div className="ov2362-s ov2362-s1">
          <svg viewBox="0 0 340 170" className="ov2362-svg" role="presentation"><rect x="110" y="50" width="74" height="40" rx="6" className="ov2362-h"/><text x="147.0" y="75.0" className="ov2362-t">7: 55</text><rect x="190" y="50" width="74" height="40" rx="6" className="ov2362-h"/><text x="227.0" y="75.0" className="ov2362-t">9: 55</text></svg>
          <div className="ov2362-cap">Largest total is 55, shared by 7 and 9</div>
        </div>
        <div className="ov2362-s ov2362-s2">
          <svg viewBox="0 0 340 170" className="ov2362-svg" role="presentation"><rect x="150" y="100" width="74" height="40" rx="6" className="ov2362-a"/><text x="187.0" y="125.0" className="ov2362-t">7: 55</text><text x="170" y="160" className="ov2362-t">answer invoice 7</text></svg>
          <div className="ov2362-cap">Tie broken by smaller ID: invoice 7 is listed with its lines</div>
        </div>
      </div>
      <div className="ov2362-goal">Goal: find the invoice with the largest total, breaking ties by the smaller invoice ID, and list its lines</div>
    </div>
  )
}
