const css = `
.ov2420{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2420-title{font-size:0.9rem;color:var(--text-dim)}
.ov2420-stage{display:grid}
.ov2420-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2420-svg{width:100%;height:auto;max-height:190px}
.ov2420-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2420-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2420-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2420-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2420-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2420-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2420-f{fill:var(--primary)}
.ov2420-p{transform-box:fill-box;transform-origin:center;animation:ov2420-pulse 1.6s ease-in-out infinite}
.ov2420-m{animation:ov2420-mv 2s ease-in-out infinite}
.ov2420-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2420-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2420-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2420-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2420-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2420-s0{animation-name:ov2420-k0}
@keyframes ov2420-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2420-s1{animation-name:ov2420-k1}
@keyframes ov2420-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2420-s2{animation-name:ov2420-k2}
@media (prefers-reduced-motion: reduce){.ov2420-s{animation:none!important;opacity:0}.ov2420-s2{animation:none!important;opacity:1}.ov2420-m,.ov2420-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2420" role="img" aria-label="Find All Good Indices: precompute how long each non-increasing run ends at a position and how long each non-decreasing run starts there">
      <style>{css}</style>
      <div className="ov2420-title">Find All Good Indices</div>
      <div className="ov2420-stage">
        <div className="ov2420-s ov2420-s0">
          <svg viewBox="0 0 340 170" className="ov2420-svg" role="presentation"><rect x="30" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="52.0" y="75.0" className="ov2420-t">9</text><rect x="80" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="102.0" y="75.0" className="ov2420-t">4</text><rect x="130" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="152.0" y="75.0" className="ov2420-t">2</text><rect x="180" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="202.0" y="75.0" className="ov2420-t">3</text><rect x="230" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="252.0" y="75.0" className="ov2420-t">5</text><rect x="280" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="302.0" y="75.0" className="ov2420-t">1</text></svg>
          <div className="ov2420-cap">Values 9 4 2 3 5 1: a good index needs k earlier non-increasing and k later non-decreasing</div>
        </div>
        <div className="ov2420-s ov2420-s1">
          <svg viewBox="0 0 340 170" className="ov2420-svg" role="presentation"><rect x="30" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="52.0" y="75.0" className="ov2420-t">9</text><rect x="80" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="102.0" y="75.0" className="ov2420-t">4</text><rect x="130" y="50" width="44" height="40" rx="6" className="ov2420-h"/><text x="152.0" y="75.0" className="ov2420-t">2</text><rect x="180" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="202.0" y="75.0" className="ov2420-t">3</text><rect x="230" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="252.0" y="75.0" className="ov2420-t">5</text><rect x="280" y="50" width="44" height="40" rx="6" className="ov2420-b"/><text x="302.0" y="75.0" className="ov2420-t">1</text><text x="170" y="140" className="ov2420-d">check both sides</text></svg>
          <div className="ov2420-cap">Index 2 (value 2): before it 9 4 2 are non-increasing; after it 3 5 are non-decreasing</div>
        </div>
        <div className="ov2420-s ov2420-s2">
          <svg viewBox="0 0 340 170" className="ov2420-svg" role="presentation"><rect x="110" y="100" width="50" height="40" rx="6" className="ov2420-h"/><text x="135.0" y="125.0" className="ov2420-t">4</text><rect x="166" y="100" width="50" height="40" rx="6" className="ov2420-h"/><text x="191.0" y="125.0" className="ov2420-t">2</text><rect x="222" y="100" width="50" height="40" rx="6" className="ov2420-h"/><text x="247.0" y="125.0" className="ov2420-t">3</text><text x="170" y="160" className="ov2420-t">good indices 2 and 3</text></svg>
          <div className="ov2420-cap">Good indices are those with k runs on both sides</div>
        </div>
      </div>
      <div className="ov2420-goal">Goal: precompute how long each non-increasing run ends at a position and how long each non-decreasing run starts there</div>
    </div>
  )
}
