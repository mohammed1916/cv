const css = `
.ov2464{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2464-title{font-size:0.9rem;color:var(--text-dim)}
.ov2464-stage{display:grid}
.ov2464-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2464-svg{width:100%;height:auto;max-height:190px}
.ov2464-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2464-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2464-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2464-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2464-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2464-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2464-f{fill:var(--primary)}
.ov2464-p{transform-box:fill-box;transform-origin:center;animation:ov2464-pulse 1.6s ease-in-out infinite}
.ov2464-m{animation:ov2464-mv 2s ease-in-out infinite}
.ov2464-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2464-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2464-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2464-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2464-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2464-s0{animation-name:ov2464-k0}
@keyframes ov2464-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2464-s1{animation-name:ov2464-k1}
@keyframes ov2464-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2464-s2{animation-name:ov2464-k2}
@media (prefers-reduced-motion: reduce){.ov2464-s{animation:none!important;opacity:0}.ov2464-s2{animation:none!important;opacity:1}.ov2464-m,.ov2464-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2464" role="img" aria-label="Minimum Subarrays in a Valid Split: prefix DP: the last piece must have endpoints with gcd above one; try each start point and keep the fewest pieces">
      <style>{css}</style>
      <div className="ov2464-title">Minimum Subarrays in a Valid Split</div>
      <div className="ov2464-stage">
        <div className="ov2464-s ov2464-s0">
          <svg viewBox="0 0 340 170" className="ov2464-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2464-b"/><text x="65.0" y="75.0" className="ov2464-t">2</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2464-b"/><text x="121.0" y="75.0" className="ov2464-t">6</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2464-b"/><text x="177.0" y="75.0" className="ov2464-t">3</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2464-b"/><text x="233.0" y="75.0" className="ov2464-t">4</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2464-b"/><text x="289.0" y="75.0" className="ov2464-t">3</text></svg>
          <div className="ov2464-cap">Values 2 6 3 4 3: a piece is valid when its ends share a factor</div>
        </div>
        <div className="ov2464-s ov2464-s1">
          <svg viewBox="0 0 340 170" className="ov2464-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2464-h"/><text x="65.0" y="75.0" className="ov2464-t">2</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2464-h"/><text x="121.0" y="75.0" className="ov2464-t">6</text><rect x="170" y="50" width="50" height="40" rx="6" className="ov2464-b"/><text x="195.0" y="75.0" className="ov2464-t">3</text><rect x="226" y="50" width="50" height="40" rx="6" className="ov2464-b"/><text x="251.0" y="75.0" className="ov2464-t">4</text><rect x="282" y="50" width="50" height="40" rx="6" className="ov2464-b"/><text x="307.0" y="75.0" className="ov2464-t">3</text><text x="170" y="150" className="ov2464-d">check each piece</text></svg>
          <div className="ov2464-cap">Piece 2 6 is valid (gcd 2); piece 3 4 3 has gcd 1 at ends? check 3 and 3</div>
        </div>
        <div className="ov2464-s ov2464-s2">
          <svg viewBox="0 0 340 170" className="ov2464-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2464-h"/><text x="65.0" y="75.0" className="ov2464-t">2</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2464-h"/><text x="121.0" y="75.0" className="ov2464-t">6</text><rect x="170" y="50" width="50" height="40" rx="6" className="ov2464-h"/><text x="195.0" y="75.0" className="ov2464-t">3</text><rect x="226" y="50" width="50" height="40" rx="6" className="ov2464-h"/><text x="251.0" y="75.0" className="ov2464-t">4</text><rect x="282" y="50" width="50" height="40" rx="6" className="ov2464-h"/><text x="307.0" y="75.0" className="ov2464-t">3</text><text x="170" y="170" className="ov2464-t">answer 2</text></svg>
          <div className="ov2464-cap">Best split: 2 6 and 3 4 3 (gcd 3), so the answer is 2 pieces</div>
        </div>
      </div>
      <div className="ov2464-goal">Goal: prefix DP: the last piece must have endpoints with gcd above one; try each start point and keep the fewest pieces</div>
    </div>
  )
}
