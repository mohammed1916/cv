const css = `
.ov2425{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2425-title{font-size:0.9rem;color:var(--text-dim)}
.ov2425-stage{display:grid}
.ov2425-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2425-svg{width:100%;height:auto;max-height:190px}
.ov2425-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2425-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2425-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2425-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2425-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2425-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2425-f{fill:var(--primary)}
.ov2425-p{transform-box:fill-box;transform-origin:center;animation:ov2425-pulse 1.6s ease-in-out infinite}
.ov2425-m{animation:ov2425-mv 2s ease-in-out infinite}
.ov2425-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2425-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2425-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2425-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2425-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2425-s0{animation-name:ov2425-k0}
@keyframes ov2425-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2425-s1{animation-name:ov2425-k1}
@keyframes ov2425-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2425-s2{animation-name:ov2425-k2}
@media (prefers-reduced-motion: reduce){.ov2425-s{animation:none!important;opacity:0}.ov2425-s2{animation:none!important;opacity:1}.ov2425-m,.ov2425-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2425" role="img" aria-label="Bitwise XOR of All Pairings: each value of one array is paired with every value of the other, so a value survives the XOR only when the other array has an odd length">
      <style>{css}</style>
      <div className="ov2425-title">Bitwise XOR of All Pairings</div>
      <div className="ov2425-stage">
        <div className="ov2425-s ov2425-s0">
          <svg viewBox="0 0 340 170" className="ov2425-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2425-b"/><text x="127.0" y="75.0" className="ov2425-t">2</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2425-b"/><text x="187.0" y="75.0" className="ov2425-t">3</text><rect x="100" y="100" width="54" height="40" rx="6" className="ov2425-b"/><text x="127.0" y="125.0" className="ov2425-t">4</text><rect x="160" y="100" width="54" height="40" rx="6" className="ov2425-b"/><text x="187.0" y="125.0" className="ov2425-t">5</text></svg>
          <div className="ov2425-cap">Arrays A = 2 3 and B = 4 5 (both length 2)</div>
        </div>
        <div className="ov2425-s ov2425-s1">
          <svg viewBox="0 0 340 170" className="ov2425-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2425-h"/><text x="127.0" y="75.0" className="ov2425-t">2</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2425-h"/><text x="187.0" y="75.0" className="ov2425-t">3</text><text x="170" y="140" className="ov2425-d">even count cancels</text></svg>
          <div className="ov2425-cap">Each element of A pairs with 2 elements of B: its XOR cancels out</div>
        </div>
        <div className="ov2425-s ov2425-s2">
          <svg viewBox="0 0 340 170" className="ov2425-svg" role="presentation"><text x="170" y="160" className="ov2425-t">answer 0</text></svg>
          <div className="ov2425-cap">Answer 0: no value survives because each length is even</div>
        </div>
      </div>
      <div className="ov2425-goal">Goal: each value of one array is paired with every value of the other, so a value survives the XOR only when the other array has an odd length</div>
    </div>
  )
}
