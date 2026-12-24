const css = `
.ov2473{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2473-title{font-size:0.9rem;color:var(--text-dim)}
.ov2473-stage{display:grid}
.ov2473-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2473-svg{width:100%;height:auto;max-height:190px}
.ov2473-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2473-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2473-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2473-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2473-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2473-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2473-f{fill:var(--primary)}
.ov2473-p{transform-box:fill-box;transform-origin:center;animation:ov2473-pulse 1.6s ease-in-out infinite}
.ov2473-m{animation:ov2473-mv 2s ease-in-out infinite}
.ov2473-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2473-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2473-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2473-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2473-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2473-s0{animation-name:ov2473-k0}
@keyframes ov2473-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2473-s1{animation-name:ov2473-k1}
@keyframes ov2473-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2473-s2{animation-name:ov2473-k2}
@media (prefers-reduced-motion: reduce){.ov2473-s{animation:none!important;opacity:0}.ov2473-s2{animation:none!important;opacity:1}.ov2473-m,.ov2473-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2473" role="img" aria-label="Minimum Cost to Buy Apples: find each city's cheapest apple trip: walk out along normal roads, buy, and return on roads whose cost is multiplied by k">
      <style>{css}</style>
      <div className="ov2473-title">Minimum Cost to Buy Apples</div>
      <div className="ov2473-stage">
        <div className="ov2473-s ov2473-s0">
          <svg viewBox="0 0 340 170" className="ov2473-svg" role="presentation"><line x1="60" y1="85" x2="170" y2="85" className="ov2473-l"/><line x1="170" y1="85" x2="280" y2="85" className="ov2473-l"/><circle cx="60" cy="85" r="16" className="ov2473-b"/><text x="60" y="89" className="ov2473-t">1</text><circle cx="170" cy="85" r="16" className="ov2473-b"/><text x="170" y="89" className="ov2473-t">2</text><circle cx="280" cy="85" r="16" className="ov2473-b"/><text x="280" y="89" className="ov2473-t">3</text><text x="170" y="130" className="ov2473-d">apple price per city</text></svg>
          <div className="ov2473-cap">Cities 1 to 3 with roads and apple prices</div>
        </div>
        <div className="ov2473-s ov2473-s1">
          <svg viewBox="0 0 340 170" className="ov2473-svg" role="presentation"><line x1="60" y1="85" x2="170" y2="85" className="ov2473-l"/><line x1="170" y1="85" x2="280" y2="85" className="ov2473-l"/><circle cx="60" cy="85" r="16" className="ov2473-h"/><text x="60" y="89" className="ov2473-t">1</text><circle cx="170" cy="85" r="16" className="ov2473-h"/><text x="170" y="89" className="ov2473-t">2</text><circle cx="280" cy="85" r="16" className="ov2473-b"/><text x="280" y="89" className="ov2473-t">3</text><text x="170" y="150" className="ov2473-d">return road costs times k</text></svg>
          <div className="ov2473-cap">Trip from city 1: out along a normal road, return with cost times k</div>
        </div>
        <div className="ov2473-s ov2473-s2">
          <svg viewBox="0 0 340 170" className="ov2473-svg" role="presentation"><line x1="60" y1="85" x2="170" y2="85" className="ov2473-l"/><line x1="170" y1="85" x2="280" y2="85" className="ov2473-l"/><circle cx="60" cy="85" r="16" className="ov2473-b"/><text x="60" y="89" className="ov2473-t">1</text><circle cx="170" cy="85" r="16" className="ov2473-a"/><text x="170" y="89" className="ov2473-t">2</text><circle cx="280" cy="85" r="16" className="ov2473-b"/><text x="280" y="89" className="ov2473-t">3</text><text x="170" y="165" className="ov2473-t">answer 3</text></svg>
          <div className="ov2473-cap">Cheapest trip for each city; answer is the minimum over cities</div>
        </div>
      </div>
      <div className="ov2473-goal">Goal: find each city's cheapest apple trip: walk out along normal roads, buy, and return on roads whose cost is multiplied by k</div>
    </div>
  )
}
