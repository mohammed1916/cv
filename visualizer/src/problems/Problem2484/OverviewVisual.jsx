const css = `
.ov2484{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2484-title{font-size:0.9rem;color:var(--text-dim)}
.ov2484-stage{display:grid}
.ov2484-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2484-svg{width:100%;height:auto;max-height:190px}
.ov2484-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2484-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2484-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2484-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2484-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2484-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2484-f{fill:var(--primary)}
.ov2484-p{transform-box:fill-box;transform-origin:center;animation:ov2484-pulse 1.6s ease-in-out infinite}
.ov2484-m{animation:ov2484-mv 2s ease-in-out infinite}
.ov2484-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2484-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2484-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2484-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2484-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2484-s0{animation-name:ov2484-k0}
@keyframes ov2484-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2484-s1{animation-name:ov2484-k1}
@keyframes ov2484-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2484-s2{animation-name:ov2484-k2}
@media (prefers-reduced-motion: reduce){.ov2484-s{animation:none!important;opacity:0}.ov2484-s2{animation:none!important;opacity:1}.ov2484-m,.ov2484-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2484" role="img" aria-label="Count Palindromic Subsequences: a length-5 palindrome has a fixed middle, so pair counts on each side of every middle position combine into the answer">
      <style>{css}</style>
      <div className="ov2484-title">Count Palindromic Subsequences</div>
      <div className="ov2484-stage">
        <div className="ov2484-s ov2484-s0">
          <svg viewBox="0 0 340 170" className="ov2484-svg" role="presentation"><rect x="80" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="102.0" y="75.0" className="ov2484-t">a</text><rect x="130" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="152.0" y="75.0" className="ov2484-t">a</text><rect x="180" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="202.0" y="75.0" className="ov2484-t">b</text><rect x="230" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="252.0" y="75.0" className="ov2484-t">b</text><rect x="280" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="302.0" y="75.0" className="ov2484-t">a</text></svg>
          <div className="ov2484-cap">String aabba: a length-5 palindrome uses one middle letter and two matching pairs</div>
        </div>
        <div className="ov2484-s ov2484-s1">
          <svg viewBox="0 0 340 170" className="ov2484-svg" role="presentation"><rect x="80" y="50" width="44" height="40" rx="6" className="ov2484-h"/><text x="102.0" y="75.0" className="ov2484-t">a</text><rect x="130" y="50" width="44" height="40" rx="6" className="ov2484-h"/><text x="152.0" y="75.0" className="ov2484-t">a</text><rect x="180" y="50" width="44" height="40" rx="6" className="ov2484-h"/><text x="202.0" y="75.0" className="ov2484-t">b</text><rect x="230" y="50" width="44" height="40" rx="6" className="ov2484-h"/><text x="252.0" y="75.0" className="ov2484-t">b</text><rect x="280" y="50" width="44" height="40" rx="6" className="ov2484-h"/><text x="302.0" y="75.0" className="ov2484-t">a</text><text x="170" y="140" className="ov2484-d">pairs of each letter around the middle</text></svg>
          <div className="ov2484-cap">Middle at index 2 (b): pairs on the left and right of it</div>
        </div>
        <div className="ov2484-s ov2484-s2">
          <svg viewBox="0 0 340 170" className="ov2484-svg" role="presentation"><rect x="80" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="102.0" y="75.0" className="ov2484-t">a</text><rect x="130" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="152.0" y="75.0" className="ov2484-t">a</text><rect x="180" y="50" width="44" height="40" rx="6" className="ov2484-a"/><text x="202.0" y="75.0" className="ov2484-t">b</text><rect x="230" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="252.0" y="75.0" className="ov2484-t">b</text><rect x="280" y="50" width="44" height="40" rx="6" className="ov2484-b"/><text x="302.0" y="75.0" className="ov2484-t">a</text><text x="170" y="160" className="ov2484-t">answer counted</text></svg>
          <div className="ov2484-cap">Count of palindromes = sum over middles of pairs times copies, answer shown</div>
        </div>
      </div>
      <div className="ov2484-goal">Goal: a length-5 palindrome has a fixed middle, so pair counts on each side of every middle position combine into the answer</div>
    </div>
  )
}
