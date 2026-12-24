const css = `
.ov2439{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2439-title{font-size:0.9rem;color:var(--text-dim)}
.ov2439-stage{display:grid}
.ov2439-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2439-svg{width:100%;height:auto;max-height:190px}
.ov2439-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2439-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2439-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2439-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2439-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2439-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2439-f{fill:var(--primary)}
.ov2439-p{transform-box:fill-box;transform-origin:center;animation:ov2439-pulse 1.6s ease-in-out infinite}
.ov2439-m{animation:ov2439-mv 2s ease-in-out infinite}
.ov2439-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2439-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2439-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2439-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2439-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2439-s0{animation-name:ov2439-k0}
@keyframes ov2439-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2439-s1{animation-name:ov2439-k1}
@keyframes ov2439-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2439-s2{animation-name:ov2439-k2}
@media (prefers-reduced-motion: reduce){.ov2439-s{animation:none!important;opacity:0}.ov2439-s2{animation:none!important;opacity:1}.ov2439-m,.ov2439-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2439" role="img" aria-label="Minimize Maximum of Array: binary search the largest allowed value and check that every prefix sum fits within it times its length">
      <style>{css}</style>
      <div className="ov2439-title">Minimize Maximum of Array</div>
      <div className="ov2439-stage">
        <div className="ov2439-s ov2439-s0">
          <svg viewBox="0 0 340 170" className="ov2439-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2439-b"/><text x="85.0" y="75.0" className="ov2439-t">3</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2439-b"/><text x="141.0" y="75.0" className="ov2439-t">7</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2439-b"/><text x="197.0" y="75.0" className="ov2439-t">1</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2439-b"/><text x="253.0" y="75.0" className="ov2439-t">6</text></svg>
          <div className="ov2439-cap">Array 3 7 1 6: the maximum after moves must be found</div>
        </div>
        <div className="ov2439-s ov2439-s1">
          <svg viewBox="0 0 340 170" className="ov2439-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2439-h"/><text x="85.0" y="75.0" className="ov2439-t">3</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2439-h"/><text x="141.0" y="75.0" className="ov2439-t">7</text><text x="170" y="140" className="ov2439-d">10 greater than 10?</text></svg>
          <div className="ov2439-cap">Guess 5: prefix sum of the first two is 10, which exceeds 5 times 2</div>
        </div>
        <div className="ov2439-s ov2439-s2">
          <svg viewBox="0 0 340 170" className="ov2439-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2439-a"/><text x="85.0" y="75.0" className="ov2439-t">3</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2439-a"/><text x="141.0" y="75.0" className="ov2439-t">7</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2439-a"/><text x="197.0" y="75.0" className="ov2439-t">1</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2439-a"/><text x="253.0" y="75.0" className="ov2439-t">6</text><text x="170" y="160" className="ov2439-t">answer 6</text></svg>
          <div className="ov2439-cap">Guess 6: every prefix fits, so the smallest feasible maximum is 6</div>
        </div>
      </div>
      <div className="ov2439-goal">Goal: binary search the largest allowed value and check that every prefix sum fits within it times its length</div>
    </div>
  )
}
