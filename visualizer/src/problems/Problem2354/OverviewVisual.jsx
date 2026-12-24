const css = `
.ov2354{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2354-title{font-size:0.9rem;color:var(--text-dim)}
.ov2354-stage{display:grid}
.ov2354-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2354-svg{width:100%;height:auto;max-height:190px}
.ov2354-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2354-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2354-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2354-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2354-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2354-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2354-f{fill:var(--primary)}
.ov2354-p{transform-box:fill-box;transform-origin:center;animation:ov2354-pulse 1.6s ease-in-out infinite}
.ov2354-m{animation:ov2354-mv 2s ease-in-out infinite}
.ov2354-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2354-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2354-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2354-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2354-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2354-s0{animation-name:ov2354-k0}
@keyframes ov2354-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2354-s1{animation-name:ov2354-k1}
@keyframes ov2354-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2354-s2{animation-name:ov2354-k2}
@media (prefers-reduced-motion: reduce){.ov2354-s{animation:none!important;opacity:0}.ov2354-s2{animation:none!important;opacity:1}.ov2354-m,.ov2354-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2354" role="img" aria-label="Number of Excellent Pairs: the OR and AND of two numbers carry the union of their set bits, so tally distinct values by bit count and combine the tallies">
      <style>{css}</style>
      <div className="ov2354-title">Number of Excellent Pairs</div>
      <div className="ov2354-stage">
        <div className="ov2354-s ov2354-s0">
          <svg viewBox="0 0 340 170" className="ov2354-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2354-b"/><text x="127.0" y="75.0" className="ov2354-t">3</text><text x="127.0" y="106" className="ov2354-d">2 bits</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2354-b"/><text x="187.0" y="75.0" className="ov2354-t">5</text><text x="187.0" y="106" className="ov2354-d">2 bits</text><rect x="220" y="50" width="54" height="40" rx="6" className="ov2354-b"/><text x="247.0" y="75.0" className="ov2354-t">7</text><text x="247.0" y="106" className="ov2354-d">3 bits</text></svg>
          <div className="ov2354-cap">Values 3 (2 bits), 5 (2 bits), 7 (3 bits)</div>
        </div>
        <div className="ov2354-s ov2354-s1">
          <svg viewBox="0 0 340 170" className="ov2354-svg" role="presentation"><rect x="90" y="90" width="104" height="40" rx="6" className="ov2354-h"/><text x="142.0" y="115.0" className="ov2354-t">2 bits: 2</text><rect x="200" y="90" width="104" height="40" rx="6" className="ov2354-h"/><text x="252.0" y="115.0" className="ov2354-t">3 bits: 1</text></svg>
          <div className="ov2354-cap">Tally distinct values per bit count: two bits 2, three bits 1</div>
        </div>
        <div className="ov2354-s ov2354-s2">
          <svg viewBox="0 0 340 170" className="ov2354-svg" role="presentation"><text x="170" y="60" className="ov2354-t">combine tallies over bit counts</text><text x="170" y="130" className="ov2354-d">answer uses all combinations</text></svg>
          <div className="ov2354-cap">Pairs whose combined bits reach the threshold count together</div>
        </div>
      </div>
      <div className="ov2354-goal">Goal: the OR and AND of two numbers carry the union of their set bits, so tally distinct values by bit count and combine the tallies</div>
    </div>
  )
}
