const css = `
.ov2339{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2339-title{font-size:0.9rem;color:var(--text-dim)}
.ov2339-stage{display:grid}
.ov2339-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2339-svg{width:100%;height:auto;max-height:190px}
.ov2339-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2339-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2339-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2339-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2339-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2339-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2339-f{fill:var(--primary)}
.ov2339-p{transform-box:fill-box;transform-origin:center;animation:ov2339-pulse 1.6s ease-in-out infinite}
.ov2339-m{animation:ov2339-mv 2s ease-in-out infinite}
.ov2339-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2339-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2339-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2339-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2339-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2339-s0{animation-name:ov2339-k0}
@keyframes ov2339-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2339-s1{animation-name:ov2339-k1}
@keyframes ov2339-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2339-s2{animation-name:ov2339-k2}
@media (prefers-reduced-motion: reduce){.ov2339-s{animation:none!important;opacity:0}.ov2339-s2{animation:none!important;opacity:1}.ov2339-m,.ov2339-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2339" role="img" aria-label="All the Matches of the League: pair every team with every other team once in each hosting direction, never with itself">
      <style>{css}</style>
      <div className="ov2339-title">All the Matches of the League</div>
      <div className="ov2339-stage">
        <div className="ov2339-s ov2339-s0">
          <svg viewBox="0 0 340 170" className="ov2339-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2339-b"/><text x="127.0" y="75.0" className="ov2339-t">A</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2339-b"/><text x="187.0" y="75.0" className="ov2339-t">B</text><rect x="220" y="50" width="54" height="40" rx="6" className="ov2339-b"/><text x="247.0" y="75.0" className="ov2339-t">C</text></svg>
          <div className="ov2339-cap">Teams A, B, C (invented)</div>
        </div>
        <div className="ov2339-s ov2339-s1">
          <svg viewBox="0 0 340 170" className="ov2339-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2339-h"/><text x="127.0" y="75.0" className="ov2339-t">A</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2339-b"/><text x="187.0" y="75.0" className="ov2339-t">B</text><rect x="220" y="50" width="54" height="40" rx="6" className="ov2339-b"/><text x="247.0" y="75.0" className="ov2339-t">C</text><text x="170" y="130" className="ov2339-d">A hosts B and C</text></svg>
          <div className="ov2339-cap">Pick a home team; every other team is the away team: A vs B, A vs C</div>
        </div>
        <div className="ov2339-s ov2339-s2">
          <svg viewBox="0 0 340 170" className="ov2339-svg" role="presentation"><text x="170" y="90" className="ov2339-t">A v B, B v A, A v C, C v A, B v C, C v B</text></svg>
          <div className="ov2339-cap">Each pair appears in both directions and never with itself: 6 matches</div>
        </div>
      </div>
      <div className="ov2339-goal">Goal: pair every team with every other team once in each hosting direction, never with itself</div>
    </div>
  )
}
