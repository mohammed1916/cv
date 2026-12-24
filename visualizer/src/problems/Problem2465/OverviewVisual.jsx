const css = `
.ov2465{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2465-title{font-size:0.9rem;color:var(--text-dim)}
.ov2465-stage{display:grid}
.ov2465-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2465-svg{width:100%;height:auto;max-height:190px}
.ov2465-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2465-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2465-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2465-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2465-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2465-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2465-f{fill:var(--primary)}
.ov2465-p{transform-box:fill-box;transform-origin:center;animation:ov2465-pulse 1.6s ease-in-out infinite}
.ov2465-m{animation:ov2465-mv 2s ease-in-out infinite}
.ov2465-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2465-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2465-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2465-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2465-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2465-s0{animation-name:ov2465-k0}
@keyframes ov2465-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2465-s1{animation-name:ov2465-k1}
@keyframes ov2465-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2465-s2{animation-name:ov2465-k2}
@media (prefers-reduced-motion: reduce){.ov2465-s{animation:none!important;opacity:0}.ov2465-s2{animation:none!important;opacity:1}.ov2465-m,.ov2465-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2465" role="img" aria-label="Number of Distinct Averages: sort the values and repeatedly pair the smallest with the largest; a set of pair sums counts the distinct averages">
      <style>{css}</style>
      <div className="ov2465-title">Number of Distinct Averages</div>
      <div className="ov2465-stage">
        <div className="ov2465-s ov2465-s0">
          <svg viewBox="0 0 340 170" className="ov2465-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2465-b"/><text x="42.0" y="75.0" className="ov2465-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2465-b"/><text x="92.0" y="75.0" className="ov2465-t">2</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2465-b"/><text x="142.0" y="75.0" className="ov2465-t">3</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2465-b"/><text x="192.0" y="75.0" className="ov2465-t">4</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2465-b"/><text x="242.0" y="75.0" className="ov2465-t">5</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2465-b"/><text x="292.0" y="75.0" className="ov2465-t">6</text></svg>
          <div className="ov2465-cap">Values 1 2 3 4 5 6 sorted</div>
        </div>
        <div className="ov2465-s ov2465-s1">
          <svg viewBox="0 0 340 170" className="ov2465-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2465-h"/><text x="42.0" y="75.0" className="ov2465-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2465-h"/><text x="92.0" y="75.0" className="ov2465-t">6</text><text x="170" y="140" className="ov2465-d">averages of 3.5</text></svg>
          <div className="ov2465-cap">Pair smallest with largest: 1 with 6, 2 with 5, 3 with 4 (each sums to 7)</div>
        </div>
        <div className="ov2465-s ov2465-s2">
          <svg viewBox="0 0 340 170" className="ov2465-svg" role="presentation"><text x="170" y="160" className="ov2465-t">answer 1</text></svg>
          <div className="ov2465-cap">All pairs give the same average, so the answer is 1</div>
        </div>
      </div>
      <div className="ov2465-goal">Goal: sort the values and repeatedly pair the smallest with the largest; a set of pair sums counts the distinct averages</div>
    </div>
  )
}
