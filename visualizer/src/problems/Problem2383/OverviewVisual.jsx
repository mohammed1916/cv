const css = `
.ov2383{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2383-title{font-size:0.9rem;color:var(--text-dim)}
.ov2383-stage{display:grid}
.ov2383-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2383-svg{width:100%;height:auto;max-height:190px}
.ov2383-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2383-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2383-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2383-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2383-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2383-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2383-f{fill:var(--primary)}
.ov2383-p{transform-box:fill-box;transform-origin:center;animation:ov2383-pulse 1.6s ease-in-out infinite}
.ov2383-m{animation:ov2383-mv 2s ease-in-out infinite}
.ov2383-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2383-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2383-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2383-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2383-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2383-s0{animation-name:ov2383-k0}
@keyframes ov2383-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2383-s1{animation-name:ov2383-k1}
@keyframes ov2383-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2383-s2{animation-name:ov2383-k2}
@media (prefers-reduced-motion: reduce){.ov2383-s{animation:none!important;opacity:0}.ov2383-s2{animation:none!important;opacity:1}.ov2383-m,.ov2383-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2383" role="img" aria-label="Minimum Hours of Training to Win a Competition: train energy once for the total cost, then train experience just enough to beat each opponent in turn">
      <style>{css}</style>
      <div className="ov2383-title">Minimum Hours of Training to Win a Competition</div>
      <div className="ov2383-stage">
        <div className="ov2383-s ov2383-s0">
          <svg viewBox="0 0 340 170" className="ov2383-svg" role="presentation"><rect x="100" y="50" width="64" height="40" rx="6" className="ov2383-b"/><text x="132.0" y="75.0" className="ov2383-t">E 4</text><rect x="170" y="50" width="64" height="40" rx="6" className="ov2383-b"/><text x="202.0" y="75.0" className="ov2383-t">X 2</text></svg>
          <div className="ov2383-cap">Energy 4, experience 2; opponents need energy and experience</div>
        </div>
        <div className="ov2383-s ov2383-s1">
          <svg viewBox="0 0 340 170" className="ov2383-svg" role="presentation"><rect x="100" y="50" width="64" height="40" rx="6" className="ov2383-h"/><text x="132.0" y="75.0" className="ov2383-t">E 4</text><rect x="170" y="50" width="64" height="40" rx="6" className="ov2383-h"/><text x="202.0" y="75.0" className="ov2383-t">sum</text></svg>
          <div className="ov2383-cap">Energy: one block of training covers the sum of the opponents' energy</div>
        </div>
        <div className="ov2383-s ov2383-s2">
          <svg viewBox="0 0 340 170" className="ov2383-svg" role="presentation"><rect x="100" y="100" width="64" height="40" rx="6" className="ov2383-h"/><text x="132.0" y="125.0" className="ov2383-t">X 2</text><rect x="170" y="100" width="64" height="40" rx="6" className="ov2383-h"/><text x="202.0" y="125.0" className="ov2383-t">+1</text><text x="170" y="160" className="ov2383-t">minimum training hours</text></svg>
          <div className="ov2383-cap">Experience: train only when an opponent's experience is higher</div>
        </div>
      </div>
      <div className="ov2383-goal">Goal: train energy once for the total cost, then train experience just enough to beat each opponent in turn</div>
    </div>
  )
}
