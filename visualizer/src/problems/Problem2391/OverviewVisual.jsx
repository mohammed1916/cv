const css = `
.ov2391{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2391-title{font-size:0.9rem;color:var(--text-dim)}
.ov2391-stage{display:grid}
.ov2391-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2391-svg{width:100%;height:auto;max-height:190px}
.ov2391-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2391-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2391-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2391-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2391-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2391-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2391-f{fill:var(--primary)}
.ov2391-p{transform-box:fill-box;transform-origin:center;animation:ov2391-pulse 1.6s ease-in-out infinite}
.ov2391-m{animation:ov2391-mv 2s ease-in-out infinite}
.ov2391-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2391-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2391-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2391-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2391-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2391-s0{animation-name:ov2391-k0}
@keyframes ov2391-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2391-s1{animation-name:ov2391-k1}
@keyframes ov2391-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2391-s2{animation-name:ov2391-k2}
@media (prefers-reduced-motion: reduce){.ov2391-s{animation:none!important;opacity:0}.ov2391-s2{animation:none!important;opacity:1}.ov2391-m,.ov2391-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2391" role="img" aria-label="Minimum Amount of Time to Collect Garbage: each truck pays the travel up to its last house plus every piece of its garbage, so prefix sums of travel give the total">
      <style>{css}</style>
      <div className="ov2391-title">Minimum Amount of Time to Collect Garbage</div>
      <div className="ov2391-stage">
        <div className="ov2391-s ov2391-s0">
          <svg viewBox="0 0 340 170" className="ov2391-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2391-b"/><text x="107.0" y="75.0" className="ov2391-t">G</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2391-b"/><text x="167.0" y="75.0" className="ov2391-t">P</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2391-b"/><text x="227.0" y="75.0" className="ov2391-t">M</text><text x="170" y="120" className="ov2391-d">travel times between houses</text></svg>
          <div className="ov2391-cap">Three trucks: each must visit houses on a street with travel times between them</div>
        </div>
        <div className="ov2391-s ov2391-s1">
          <svg viewBox="0 0 340 170" className="ov2391-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2391-h"/><text x="107.0" y="75.0" className="ov2391-t">G 2</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2391-h"/><text x="167.0" y="75.0" className="ov2391-t">P 3</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2391-h"/><text x="227.0" y="75.0" className="ov2391-t">M 1</text></svg>
          <div className="ov2391-cap">Garbage pickup time: each unit of paper, glass or metal costs one minute</div>
        </div>
        <div className="ov2391-s ov2391-s2">
          <svg viewBox="0 0 340 170" className="ov2391-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2391-b"/><text x="107.0" y="75.0" className="ov2391-t">G 2</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2391-b"/><text x="167.0" y="75.0" className="ov2391-t">P 3</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2391-b"/><text x="227.0" y="75.0" className="ov2391-t">M 1</text><text x="170" y="150" className="ov2391-t">answer = pickups + travel</text></svg>
          <div className="ov2391-cap">Each truck travels only to its last house, using prefix sums of travel</div>
        </div>
      </div>
      <div className="ov2391-goal">Goal: each truck pays the travel up to its last house plus every piece of its garbage, so prefix sums of travel give the total</div>
    </div>
  )
}
