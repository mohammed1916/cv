const css = `
.ov2426{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2426-title{font-size:0.9rem;color:var(--text-dim)}
.ov2426-stage{display:grid}
.ov2426-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2426-svg{width:100%;height:auto;max-height:190px}
.ov2426-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2426-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2426-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2426-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2426-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2426-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2426-f{fill:var(--primary)}
.ov2426-p{transform-box:fill-box;transform-origin:center;animation:ov2426-pulse 1.6s ease-in-out infinite}
.ov2426-m{animation:ov2426-mv 2s ease-in-out infinite}
.ov2426-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2426-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2426-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2426-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2426-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2426-s0{animation-name:ov2426-k0}
@keyframes ov2426-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2426-s1{animation-name:ov2426-k1}
@keyframes ov2426-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2426-s2{animation-name:ov2426-k2}
@media (prefers-reduced-motion: reduce){.ov2426-s{animation:none!important;opacity:0}.ov2426-s2{animation:none!important;opacity:1}.ov2426-m,.ov2426-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2426" role="img" aria-label="Number of Pairs Satisfying Inequality: rewrite nums1 minus nums2 as one difference array, then count earlier differences small enough for each later index">
      <style>{css}</style>
      <div className="ov2426-title">Number of Pairs Satisfying Inequality</div>
      <div className="ov2426-stage">
        <div className="ov2426-s ov2426-s0">
          <svg viewBox="0 0 340 170" className="ov2426-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2426-b"/><text x="85.0" y="75.0" className="ov2426-t">2</text><text x="85.0" y="106" className="ov2426-d">d0</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2426-b"/><text x="141.0" y="75.0" className="ov2426-t">0</text><text x="141.0" y="106" className="ov2426-d">d1</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2426-b"/><text x="197.0" y="75.0" className="ov2426-t">1</text><text x="197.0" y="106" className="ov2426-d">d2</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2426-b"/><text x="253.0" y="75.0" className="ov2426-t">3</text><text x="253.0" y="106" className="ov2426-d">d3</text></svg>
          <div className="ov2426-cap">nums1 minus nums2 gives differences 2, 0, 1, 3</div>
        </div>
        <div className="ov2426-s ov2426-s1">
          <svg viewBox="0 0 340 170" className="ov2426-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2426-h"/><text x="85.0" y="75.0" className="ov2426-t">2</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2426-h"/><text x="141.0" y="75.0" className="ov2426-t">0</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2426-h"/><text x="197.0" y="75.0" className="ov2426-t">1</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2426-b"/><text x="253.0" y="75.0" className="ov2426-t">3</text><text x="170" y="140" className="ov2426-d">count earlier values</text></svg>
          <div className="ov2426-cap">For index 3 with difference 3, count earlier d_i at most 3 + k</div>
        </div>
        <div className="ov2426-s ov2426-s2">
          <svg viewBox="0 0 340 170" className="ov2426-svg" role="presentation"><rect x="130" y="110" width="84" height="40" rx="6" className="ov2426-a"/><text x="172.0" y="135.0" className="ov2426-t">3 pairs</text><text x="170" y="160" className="ov2426-t">answer 3</text></svg>
          <div className="ov2426-cap">Sum of those counts is the answer for all index pairs</div>
        </div>
      </div>
      <div className="ov2426-goal">Goal: rewrite nums1 minus nums2 as one difference array, then count earlier differences small enough for each later index</div>
    </div>
  )
}
