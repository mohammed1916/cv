const css = `
.ov2463{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2463-title{font-size:0.9rem;color:var(--text-dim)}
.ov2463-stage{display:grid}
.ov2463-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2463-svg{width:100%;height:auto;max-height:190px}
.ov2463-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2463-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2463-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2463-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2463-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2463-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2463-f{fill:var(--primary)}
.ov2463-p{transform-box:fill-box;transform-origin:center;animation:ov2463-pulse 1.6s ease-in-out infinite}
.ov2463-m{animation:ov2463-mv 2s ease-in-out infinite}
.ov2463-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2463-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2463-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2463-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2463-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2463-s0{animation-name:ov2463-k0}
@keyframes ov2463-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2463-s1{animation-name:ov2463-k1}
@keyframes ov2463-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2463-s2{animation-name:ov2463-k2}
@media (prefers-reduced-motion: reduce){.ov2463-s{animation:none!important;opacity:0}.ov2463-s2{animation:none!important;opacity:1}.ov2463-m,.ov2463-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2463" role="img" aria-label="Minimum Total Distance Traveled: sort robots and factories, then let each factory take a block of neighbouring robots within its limit">
      <style>{css}</style>
      <div className="ov2463-title">Minimum Total Distance Traveled</div>
      <div className="ov2463-stage">
        <div className="ov2463-s ov2463-s0">
          <svg viewBox="0 0 340 170" className="ov2463-svg" role="presentation"><line x1="30" y1="100" x2="310" y2="100" className="ov2463-l"/><text x="100" y="80" className="ov2463-t">robots 0, 4</text><text x="220" y="140" className="ov2463-t">factories 2 and 5</text></svg>
          <div className="ov2463-cap">Robots at 0 and 4; factories at 2 (limit 1) and 5</div>
        </div>
        <div className="ov2463-s ov2463-s1">
          <svg viewBox="0 0 340 170" className="ov2463-svg" role="presentation"><line x1="30" y1="100" x2="310" y2="100" className="ov2463-l"/><line x1="80" y1="100" x2="120" y2="100" className="ov2463-a"/><line x1="200" y1="100" x2="230" y2="100" className="ov2463-a"/><text x="170" y="140" className="ov2463-d">distances 2 and 1</text></svg>
          <div className="ov2463-cap">Sorted: factory at 2 takes robot 0 (distance 2), factory 5 takes robot 4 (distance 1)</div>
        </div>
        <div className="ov2463-s ov2463-s2">
          <svg viewBox="0 0 340 170" className="ov2463-svg" role="presentation"><text x="170" y="160" className="ov2463-t">answer 3</text></svg>
          <div className="ov2463-cap">Total distance 3, the minimum</div>
        </div>
      </div>
      <div className="ov2463-goal">Goal: sort robots and factories, then let each factory take a block of neighbouring robots within its limit</div>
    </div>
  )
}
