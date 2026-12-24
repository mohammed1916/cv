const css = `
.ov2475{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2475-title{font-size:0.9rem;color:var(--text-dim)}
.ov2475-stage{display:grid}
.ov2475-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2475-svg{width:100%;height:auto;max-height:190px}
.ov2475-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2475-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2475-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2475-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2475-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2475-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2475-f{fill:var(--primary)}
.ov2475-p{transform-box:fill-box;transform-origin:center;animation:ov2475-pulse 1.6s ease-in-out infinite}
.ov2475-m{animation:ov2475-mv 2s ease-in-out infinite}
.ov2475-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2475-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2475-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2475-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2475-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2475-s0{animation-name:ov2475-k0}
@keyframes ov2475-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2475-s1{animation-name:ov2475-k1}
@keyframes ov2475-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2475-s2{animation-name:ov2475-k2}
@media (prefers-reduced-motion: reduce){.ov2475-s{animation:none!important;opacity:0}.ov2475-s2{animation:none!important;opacity:1}.ov2475-m,.ov2475-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2475" role="img" aria-label="Number of Unequal Triplets in Array: group equal values, then take each group as the middle one and multiply the entries before it, its own copies, and the entries after it">
      <style>{css}</style>
      <div className="ov2475-title">Number of Unequal Triplets in Array</div>
      <div className="ov2475-stage">
        <div className="ov2475-s ov2475-s0">
          <svg viewBox="0 0 340 170" className="ov2475-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="82.0" y="75.0" className="ov2475-t">4</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="132.0" y="75.0" className="ov2475-t">4</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="182.0" y="75.0" className="ov2475-t">3</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="232.0" y="75.0" className="ov2475-t">1</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="282.0" y="75.0" className="ov2475-t">1</text></svg>
          <div className="ov2475-cap">Values 4 4 3 1 1 with groups of equal values</div>
        </div>
        <div className="ov2475-s ov2475-s1">
          <svg viewBox="0 0 340 170" className="ov2475-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2475-h"/><text x="82.0" y="75.0" className="ov2475-t">4</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2475-h"/><text x="132.0" y="75.0" className="ov2475-t">4</text><rect x="200" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="222.0" y="75.0" className="ov2475-t">3</text><rect x="250" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="272.0" y="75.0" className="ov2475-t">1</text><rect x="300" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="322.0" y="75.0" className="ov2475-t">1</text><text x="170" y="140" className="ov2475-d">4 is the middle value</text></svg>
          <div className="ov2475-cap">Middle group 4: before it nothing, after it 3 1 1</div>
        </div>
        <div className="ov2475-s ov2475-s2">
          <svg viewBox="0 0 340 170" className="ov2475-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="82.0" y="75.0" className="ov2475-t">4</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="132.0" y="75.0" className="ov2475-t">4</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2475-h"/><text x="182.0" y="75.0" className="ov2475-t">3</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="232.0" y="75.0" className="ov2475-t">1</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2475-b"/><text x="282.0" y="75.0" className="ov2475-t">1</text><text x="170" y="160" className="ov2475-t">answer 4</text></svg>
          <div className="ov2475-cap">Each unequal triplet is counted once by its middle group; answer 4</div>
        </div>
      </div>
      <div className="ov2475-goal">Goal: group equal values, then take each group as the middle one and multiply the entries before it, its own copies, and the entries after it</div>
    </div>
  )
}
