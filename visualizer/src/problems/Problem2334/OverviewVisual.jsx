const css = `
.ov2334{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2334-title{font-size:0.9rem;color:var(--text-dim)}
.ov2334-stage{display:grid}
.ov2334-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2334-svg{width:100%;height:auto;max-height:190px}
.ov2334-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2334-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2334-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2334-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2334-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2334-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2334-f{fill:var(--primary)}
.ov2334-p{transform-box:fill-box;transform-origin:center;animation:ov2334-pulse 1.6s ease-in-out infinite}
.ov2334-m{animation:ov2334-mv 2s ease-in-out infinite}
.ov2334-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2334-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2334-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2334-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2334-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2334-s0{animation-name:ov2334-k0}
@keyframes ov2334-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2334-s1{animation-name:ov2334-k1}
@keyframes ov2334-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2334-s2{animation-name:ov2334-k2}
@media (prefers-reduced-motion: reduce){.ov2334-s{animation:none!important;opacity:0}.ov2334-s2{animation:none!important;opacity:1}.ov2334-m,.ov2334-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2334" role="img" aria-label="Subarray With Elements Greater Than Varying Threshold: a length-k subarray works when every element exceeds threshold over k; a monotonic stack finds one quickly">
      <style>{css}</style>
      <div className="ov2334-title">Subarray With Elements Greater Than Varying Threshold</div>
      <div className="ov2334-stage">
        <div className="ov2334-s ov2334-s0">
          <svg viewBox="0 0 340 170" className="ov2334-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="45.0" y="75.0" className="ov2334-t">5</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="101.0" y="75.0" className="ov2334-t">3</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="157.0" y="75.0" className="ov2334-t">7</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="213.0" y="75.0" className="ov2334-t">6</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="269.0" y="75.0" className="ov2334-t">1</text></svg>
          <div className="ov2334-cap">Values 5, 3, 7, 6, 1 and threshold 9</div>
        </div>
        <div className="ov2334-s ov2334-s1">
          <svg viewBox="0 0 340 170" className="ov2334-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2334-h"/><text x="45.0" y="75.0" className="ov2334-t">5</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="101.0" y="75.0" className="ov2334-t">3</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="157.0" y="75.0" className="ov2334-t">7</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="213.0" y="75.0" className="ov2334-t">6</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="269.0" y="75.0" className="ov2334-t">1</text><text x="170" y="120" className="ov2334-d">5 passes, 3 fails</text></svg>
          <div className="ov2334-cap">For a window of length 2 each value must exceed 9 divided by 2 = 4.5</div>
        </div>
        <div className="ov2334-s ov2334-s2">
          <svg viewBox="0 0 340 170" className="ov2334-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2334-h"/><text x="45.0" y="75.0" className="ov2334-t">5</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="101.0" y="75.0" className="ov2334-t">3</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2334-h"/><text x="157.0" y="75.0" className="ov2334-t">7</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2334-h"/><text x="213.0" y="75.0" className="ov2334-t">6</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2334-b"/><text x="269.0" y="75.0" className="ov2334-t">1</text><text x="170" y="150" className="ov2334-t">answer is a length-3 subarray</text></svg>
          <div className="ov2334-cap">Length 3 needs every value above 3: 7, 6, 5 work</div>
        </div>
      </div>
      <div className="ov2334-goal">Goal: a length-k subarray works when every element exceeds threshold over k; a monotonic stack finds one quickly</div>
    </div>
  )
}
