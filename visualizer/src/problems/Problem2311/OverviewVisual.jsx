const css = `
.ov2311{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2311-title{font-size:0.9rem;color:var(--text-dim)}
.ov2311-stage{display:grid}
.ov2311-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2311-svg{width:100%;height:auto;max-height:190px}
.ov2311-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2311-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2311-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2311-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2311-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2311-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2311-f{fill:var(--primary)}
.ov2311-p{transform-box:fill-box;transform-origin:center;animation:ov2311-pulse 1.6s ease-in-out infinite}
.ov2311-m{animation:ov2311-mv 2s ease-in-out infinite}
.ov2311-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2311-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2311-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2311-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2311-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2311-s0{animation-name:ov2311-k0}
@keyframes ov2311-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2311-s1{animation-name:ov2311-k1}
@keyframes ov2311-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2311-s2{animation-name:ov2311-k2}
@media (prefers-reduced-motion: reduce){.ov2311-s{animation:none!important;opacity:0}.ov2311-s2{animation:none!important;opacity:1}.ov2311-m,.ov2311-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2311" role="img" aria-label="Longest Binary Subsequence Less Than or Equal to K: keep the longest suffix whose binary value fits under k, and every zero before it adds one for free">
      <style>{css}</style>
      <div className="ov2311-title">Longest Binary Subsequence Less Than or Equal to K</div>
      <div className="ov2311-stage">
        <div className="ov2311-s ov2311-s0">
          <svg viewBox="0 0 340 170" className="ov2311-svg" role="presentation"><rect x="10" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="29.0" y="75.0" className="ov2311-t">1</text><rect x="54" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="73.0" y="75.0" className="ov2311-t">0</text><rect x="98" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="117.0" y="75.0" className="ov2311-t">1</text><rect x="142" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="161.0" y="75.0" className="ov2311-t">1</text><rect x="186" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="205.0" y="75.0" className="ov2311-t">0</text><rect x="230" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="249.0" y="75.0" className="ov2311-t">0</text><rect x="274" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="293.0" y="75.0" className="ov2311-t">1</text></svg>
          <div className="ov2311-cap">Binary string 1 0 1 1 0 0 1 and k = 4</div>
        </div>
        <div className="ov2311-s ov2311-s1">
          <svg viewBox="0 0 340 170" className="ov2311-svg" role="presentation"><rect x="10" y="50" width="38" height="40" rx="6" className="ov2311-d"/><text x="29.0" y="75.0" className="ov2311-t">1</text><rect x="54" y="50" width="38" height="40" rx="6" className="ov2311-d"/><text x="73.0" y="75.0" className="ov2311-t">0</text><rect x="98" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="117.0" y="75.0" className="ov2311-t">1</text><rect x="142" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="161.0" y="75.0" className="ov2311-t">1</text><rect x="186" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="205.0" y="75.0" className="ov2311-t">0</text><rect x="230" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="249.0" y="75.0" className="ov2311-t">0</text><rect x="274" y="50" width="38" height="40" rx="6" className="ov2311-b"/><text x="293.0" y="75.0" className="ov2311-t">1</text><text x="170" y="120" className="ov2311-d">suffix value must stay at most 4</text></svg>
          <div className="ov2311-cap">Walk from the right: a suffix whose value is above 4 must lose its leftmost bits</div>
        </div>
        <div className="ov2311-s ov2311-s2">
          <svg viewBox="0 0 340 170" className="ov2311-svg" role="presentation"><rect x="10" y="50" width="38" height="40" rx="6" className="ov2311-d"/><text x="29.0" y="75.0" className="ov2311-t">1</text><rect x="54" y="50" width="38" height="40" rx="6" className="ov2311-d"/><text x="73.0" y="75.0" className="ov2311-t">0</text><rect x="98" y="50" width="38" height="40" rx="6" className="ov2311-d"/><text x="117.0" y="75.0" className="ov2311-t">1</text><rect x="142" y="50" width="38" height="40" rx="6" className="ov2311-d"/><text x="161.0" y="75.0" className="ov2311-t">1</text><rect x="186" y="50" width="38" height="40" rx="6" className="ov2311-h"/><text x="205.0" y="75.0" className="ov2311-t">0</text><rect x="230" y="50" width="38" height="40" rx="6" className="ov2311-h"/><text x="249.0" y="75.0" className="ov2311-t">0</text><rect x="274" y="50" width="38" height="40" rx="6" className="ov2311-h"/><text x="293.0" y="75.0" className="ov2311-t">1</text><text x="170" y="150" className="ov2311-t">kept suffix plus zeros to its left</text></svg>
          <div className="ov2311-cap">Kept suffix 1 0 0 1 (value 9?) is too big: keep 0 0 1 (value 1) and add zeros on the left</div>
        </div>
      </div>
      <div className="ov2311-goal">Goal: keep the longest suffix whose binary value fits under k, and every zero before it adds one for free</div>
    </div>
  )
}
