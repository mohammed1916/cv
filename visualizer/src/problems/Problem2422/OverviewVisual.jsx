const css = `
.ov2422{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2422-title{font-size:0.9rem;color:var(--text-dim)}
.ov2422-stage{display:grid}
.ov2422-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2422-svg{width:100%;height:auto;max-height:190px}
.ov2422-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2422-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2422-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2422-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2422-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2422-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2422-f{fill:var(--primary)}
.ov2422-p{transform-box:fill-box;transform-origin:center;animation:ov2422-pulse 1.6s ease-in-out infinite}
.ov2422-m{animation:ov2422-mv 2s ease-in-out infinite}
.ov2422-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2422-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2422-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2422-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2422-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2422-s0{animation-name:ov2422-k0}
@keyframes ov2422-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2422-s1{animation-name:ov2422-k1}
@keyframes ov2422-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2422-s2{animation-name:ov2422-k2}
@media (prefers-reduced-motion: reduce){.ov2422-s{animation:none!important;opacity:0}.ov2422-s2{animation:none!important;opacity:1}.ov2422-m,.ov2422-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2422" role="img" aria-label="Merge Operations to Turn Array Into a Palindrome: two pointers grow equal-sum end groups; the smaller group merges with its neighbour until the sums match">
      <style>{css}</style>
      <div className="ov2422-title">Merge Operations to Turn Array Into a Palindrome</div>
      <div className="ov2422-stage">
        <div className="ov2422-s ov2422-s0">
          <svg viewBox="0 0 340 170" className="ov2422-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="42.0" y="75.0" className="ov2422-t">4</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="92.0" y="75.0" className="ov2422-t">3</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="142.0" y="75.0" className="ov2422-t">2</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="192.0" y="75.0" className="ov2422-t">1</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="242.0" y="75.0" className="ov2422-t">3</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="292.0" y="75.0" className="ov2422-t">2</text></svg>
          <div className="ov2422-cap">Array 4 3 2 1 3 2: pointers at both ends</div>
        </div>
        <div className="ov2422-s ov2422-s1">
          <svg viewBox="0 0 340 170" className="ov2422-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2422-h"/><text x="42.0" y="75.0" className="ov2422-t">4</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="92.0" y="75.0" className="ov2422-t">3</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="142.0" y="75.0" className="ov2422-t">2</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="192.0" y="75.0" className="ov2422-t">1</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2422-b"/><text x="242.0" y="75.0" className="ov2422-t">3</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2422-h"/><text x="292.0" y="75.0" className="ov2422-t">2</text><text x="170" y="140" className="ov2422-d">merge the smaller side</text></svg>
          <div className="ov2422-cap">Left 4 and right 2 differ: merge the smaller end with its neighbour</div>
        </div>
        <div className="ov2422-s ov2422-s2">
          <svg viewBox="0 0 340 170" className="ov2422-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2422-a"/><text x="42.0" y="75.0" className="ov2422-t">4</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2422-a"/><text x="92.0" y="75.0" className="ov2422-t">3</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2422-a"/><text x="142.0" y="75.0" className="ov2422-t">2</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2422-a"/><text x="192.0" y="75.0" className="ov2422-t">1</text><rect x="220" y="50" width="44" height="40" rx="6" className="ov2422-a"/><text x="242.0" y="75.0" className="ov2422-t">3</text><rect x="270" y="50" width="44" height="40" rx="6" className="ov2422-a"/><text x="292.0" y="75.0" className="ov2422-t">2</text><text x="170" y="160" className="ov2422-t">answer 2 merges</text></svg>
          <div className="ov2422-cap">After merges the ends match; answer counts the merge operations</div>
        </div>
      </div>
      <div className="ov2422-goal">Goal: two pointers grow equal-sum end groups; the smaller group merges with its neighbour until the sums match</div>
    </div>
  )
}
