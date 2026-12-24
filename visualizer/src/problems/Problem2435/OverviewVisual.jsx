const css = `
.ov2435{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2435-title{font-size:0.9rem;color:var(--text-dim)}
.ov2435-stage{display:grid}
.ov2435-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2435-svg{width:100%;height:auto;max-height:190px}
.ov2435-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2435-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2435-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2435-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2435-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2435-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2435-f{fill:var(--primary)}
.ov2435-p{transform-box:fill-box;transform-origin:center;animation:ov2435-pulse 1.6s ease-in-out infinite}
.ov2435-m{animation:ov2435-mv 2s ease-in-out infinite}
.ov2435-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2435-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2435-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2435-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2435-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2435-s0{animation-name:ov2435-k0}
@keyframes ov2435-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2435-s1{animation-name:ov2435-k1}
@keyframes ov2435-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2435-s2{animation-name:ov2435-k2}
@media (prefers-reduced-motion: reduce){.ov2435-s{animation:none!important;opacity:0}.ov2435-s2{animation:none!important;opacity:1}.ov2435-m,.ov2435-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2435" role="img" aria-label="Paths in Matrix Whose Sum Is Divisible by K: count right-or-down paths by the remainder of their sum mod k, so each cell stores one count per remainder">
      <style>{css}</style>
      <div className="ov2435-title">Paths in Matrix Whose Sum Is Divisible by K</div>
      <div className="ov2435-stage">
        <div className="ov2435-s ov2435-s0">
          <svg viewBox="0 0 340 170" className="ov2435-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2435-b"/><text x="45.0" y="39.0" className="ov2435-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2435-b"/><text x="79.0" y="39.0" className="ov2435-t">2</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2435-b"/><text x="45.0" y="73.0" className="ov2435-t">3</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2435-b"/><text x="79.0" y="73.0" className="ov2435-t">4</text></svg>
          <div className="ov2435-cap">A 2 by 2 grid with k = 2; paths go right or down</div>
        </div>
        <div className="ov2435-s ov2435-s1">
          <svg viewBox="0 0 340 170" className="ov2435-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2435-h"/><text x="45.0" y="39.0" className="ov2435-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2435-h"/><text x="79.0" y="39.0" className="ov2435-t">2</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2435-b"/><text x="45.0" y="73.0" className="ov2435-t">3</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2435-h"/><text x="79.0" y="73.0" className="ov2435-t">4</text><text x="170" y="155" className="ov2435-d">path 1: sum 7</text></svg>
          <div className="ov2435-cap">From the top-left, two paths: 1, 2, 4 (sum 7) and 1, 3, 4 (sum 8)</div>
        </div>
        <div className="ov2435-s ov2435-s2">
          <svg viewBox="0 0 340 170" className="ov2435-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2435-a"/><text x="45.0" y="39.0" className="ov2435-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2435-b"/><text x="79.0" y="39.0" className="ov2435-t">2</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2435-a"/><text x="45.0" y="73.0" className="ov2435-t">3</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2435-a"/><text x="79.0" y="73.0" className="ov2435-t">4</text><text x="170" y="160" className="ov2435-t">answer 1</text></svg>
          <div className="ov2435-cap">Divisible sums by 2: only the path with sum 8 counts, answer 1</div>
        </div>
      </div>
      <div className="ov2435-goal">Goal: count right-or-down paths by the remainder of their sum mod k, so each cell stores one count per remainder</div>
    </div>
  )
}
