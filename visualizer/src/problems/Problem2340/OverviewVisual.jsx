const css = `
.ov2340{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2340-title{font-size:0.9rem;color:var(--text-dim)}
.ov2340-stage{display:grid}
.ov2340-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2340-svg{width:100%;height:auto;max-height:190px}
.ov2340-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2340-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2340-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2340-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2340-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2340-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2340-f{fill:var(--primary)}
.ov2340-p{transform-box:fill-box;transform-origin:center;animation:ov2340-pulse 1.6s ease-in-out infinite}
.ov2340-m{animation:ov2340-mv 2s ease-in-out infinite}
.ov2340-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2340-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2340-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2340-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2340-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2340-s0{animation-name:ov2340-k0}
@keyframes ov2340-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2340-s1{animation-name:ov2340-k1}
@keyframes ov2340-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2340-s2{animation-name:ov2340-k2}
@media (prefers-reduced-motion: reduce){.ov2340-s{animation:none!important;opacity:0}.ov2340-s2{animation:none!important;opacity:1}.ov2340-m,.ov2340-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2340" role="img" aria-label="Minimum Adjacent Swaps to Make a Valid Array: slide the leftmost minimum to the front and the rightmost maximum to the back, counting each adjacent swap">
      <style>{css}</style>
      <div className="ov2340-title">Minimum Adjacent Swaps to Make a Valid Array</div>
      <div className="ov2340-stage">
        <div className="ov2340-s ov2340-s0">
          <svg viewBox="0 0 340 170" className="ov2340-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="45.0" y="75.0" className="ov2340-t">3</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2340-h"/><text x="101.0" y="75.0" className="ov2340-t">1</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="157.0" y="75.0" className="ov2340-t">4</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2340-h"/><text x="213.0" y="75.0" className="ov2340-t">1</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2340-h"/><text x="269.0" y="75.0" className="ov2340-t">5</text></svg>
          <div className="ov2340-cap">Array 3 1 4 1 5, minimum is 1 and maximum is 5</div>
        </div>
        <div className="ov2340-s ov2340-s1">
          <svg viewBox="0 0 340 170" className="ov2340-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2340-h"/><text x="45.0" y="75.0" className="ov2340-t">1</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="101.0" y="75.0" className="ov2340-t">3</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="157.0" y="75.0" className="ov2340-t">4</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="213.0" y="75.0" className="ov2340-t">1</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2340-h"/><text x="269.0" y="75.0" className="ov2340-t">5</text><text x="170" y="130" className="ov2340-d">1 swap</text></svg>
          <div className="ov2340-cap">Move the leftmost 1 to the front: 1 swaps</div>
        </div>
        <div className="ov2340-s ov2340-s2">
          <svg viewBox="0 0 340 170" className="ov2340-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="45.0" y="75.0" className="ov2340-t">1</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="101.0" y="75.0" className="ov2340-t">3</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="157.0" y="75.0" className="ov2340-t">4</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2340-b"/><text x="213.0" y="75.0" className="ov2340-t">1</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2340-a"/><text x="269.0" y="75.0" className="ov2340-t">5</text><text x="170" y="130" className="ov2340-t">total swaps counted</text></svg>
          <div className="ov2340-cap">Move the rightmost 5 to the back, adjusting for the moved 1</div>
        </div>
      </div>
      <div className="ov2340-goal">Goal: slide the leftmost minimum to the front and the rightmost maximum to the back, counting each adjacent swap</div>
    </div>
  )
}
