const css = `
.ov2291{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2291-title{font-size:0.9rem;color:var(--text-dim)}
.ov2291-stage{display:grid}
.ov2291-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2291-svg{width:100%;height:auto;max-height:190px}
.ov2291-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2291-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2291-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2291-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2291-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2291-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2291-f{fill:var(--primary)}
.ov2291-p{transform-box:fill-box;transform-origin:center;animation:ov2291-pulse 1.6s ease-in-out infinite}
.ov2291-m{animation:ov2291-mv 2s ease-in-out infinite}
.ov2291-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2291-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2291-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2291-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2291-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2291-s0{animation-name:ov2291-k0}
@keyframes ov2291-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2291-s1{animation-name:ov2291-k1}
@keyframes ov2291-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2291-s2{animation-name:ov2291-k2}
@keyframes ov2291-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2291-s3{animation-name:ov2291-k3}
@media (prefers-reduced-motion: reduce){.ov2291-s{animation:none!important;opacity:0}.ov2291-s3{animation:none!important;opacity:1}.ov2291-m,.ov2291-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2291" role="img" aria-label="Maximum Profit From Trading Stocks: each stock is bought or skipped; the row of best profit per budget is updated one stock at a time">
      <style>{css}</style>
      <div className="ov2291-title">Maximum Profit From Trading Stocks</div>
      <div className="ov2291-stage">
        <div className="ov2291-s ov2291-s0">
          <svg viewBox="0 0 340 170" className="ov2291-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="39.0" y="75.0" className="ov2291-t">0</text><text x="39.0" y="106" className="ov2291-d">0</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="83.0" y="75.0" className="ov2291-t">1</text><text x="83.0" y="106" className="ov2291-d">0</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="127.0" y="75.0" className="ov2291-t">2</text><text x="127.0" y="106" className="ov2291-d">0</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="171.0" y="75.0" className="ov2291-t">3</text><text x="171.0" y="106" className="ov2291-d">0</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="215.0" y="75.0" className="ov2291-t">4</text><text x="215.0" y="106" className="ov2291-d">0</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="259.0" y="75.0" className="ov2291-t">5</text><text x="259.0" y="106" className="ov2291-d">0</text></svg>
          <div className="ov2291-cap">Stocks as (price, profit): A (2, 3), B (3, 4), C (4, 5); budget 5</div>
        </div>
        <div className="ov2291-s ov2291-s1">
          <svg viewBox="0 0 340 170" className="ov2291-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="39.0" y="75.0" className="ov2291-t">0</text><text x="39.0" y="106" className="ov2291-d">b0</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="83.0" y="75.0" className="ov2291-t">0</text><text x="83.0" y="106" className="ov2291-d">b1</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2291-h"/><text x="127.0" y="75.0" className="ov2291-t">3</text><text x="127.0" y="106" className="ov2291-d">b2</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2291-h"/><text x="171.0" y="75.0" className="ov2291-t">3</text><text x="171.0" y="106" className="ov2291-d">b3</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2291-h"/><text x="215.0" y="75.0" className="ov2291-t">3</text><text x="215.0" y="106" className="ov2291-d">b4</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2291-h"/><text x="259.0" y="75.0" className="ov2291-t">3</text><text x="259.0" y="106" className="ov2291-d">b5</text></svg>
          <div className="ov2291-cap">Add A: every budget of 2 or more gains profit 3</div>
        </div>
        <div className="ov2291-s ov2291-s2">
          <svg viewBox="0 0 340 170" className="ov2291-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="39.0" y="75.0" className="ov2291-t">0</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="83.0" y="75.0" className="ov2291-t">0</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="127.0" y="75.0" className="ov2291-t">3</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2291-h"/><text x="171.0" y="75.0" className="ov2291-t">4</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="215.0" y="75.0" className="ov2291-t">4</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2291-h"/><text x="259.0" y="75.0" className="ov2291-t">7</text></svg>
          <div className="ov2291-cap">Add B: budget 5 can buy A and B for 7; budget 3 gets 4 from B alone</div>
        </div>
        <div className="ov2291-s ov2291-s3">
          <svg viewBox="0 0 340 170" className="ov2291-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="39.0" y="75.0" className="ov2291-t">0</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="83.0" y="75.0" className="ov2291-t">0</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="127.0" y="75.0" className="ov2291-t">3</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="171.0" y="75.0" className="ov2291-t">4</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2291-b"/><text x="215.0" y="75.0" className="ov2291-t">5</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2291-h"/><text x="259.0" y="75.0" className="ov2291-t">7</text></svg>
          <div className="ov2291-cap">Add C: budget 4 becomes 5, budget 5 keeps 7; the answer is the last cell</div>
        </div>
      </div>
      <div className="ov2291-goal">Goal: each stock is bought or skipped; the row of best profit per budget is updated one stock at a time</div>
    </div>
  )
}
