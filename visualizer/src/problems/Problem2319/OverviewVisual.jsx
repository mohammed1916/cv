const css = `
.ov2319{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2319-title{font-size:0.9rem;color:var(--text-dim)}
.ov2319-stage{display:grid}
.ov2319-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2319-svg{width:100%;height:auto;max-height:190px}
.ov2319-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2319-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2319-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2319-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2319-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2319-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2319-f{fill:var(--primary)}
.ov2319-p{transform-box:fill-box;transform-origin:center;animation:ov2319-pulse 1.6s ease-in-out infinite}
.ov2319-m{animation:ov2319-mv 2s ease-in-out infinite}
.ov2319-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2319-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2319-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2319-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2319-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2319-s0{animation-name:ov2319-k0}
@keyframes ov2319-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2319-s1{animation-name:ov2319-k1}
@keyframes ov2319-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2319-s2{animation-name:ov2319-k2}
@media (prefers-reduced-motion: reduce){.ov2319-s{animation:none!important;opacity:0}.ov2319-s2{animation:none!important;opacity:1}.ov2319-m,.ov2319-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2319" role="img" aria-label="Check if Matrix Is X-Matrix: a square matrix is an X-matrix when both diagonals are nonzero and every other cell is zero">
      <style>{css}</style>
      <div className="ov2319-title">Check if Matrix Is X-Matrix</div>
      <div className="ov2319-stage">
        <div className="ov2319-s ov2319-s0">
          <svg viewBox="0 0 340 170" className="ov2319-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2319-b"/><text x="45.0" y="39.0" className="ov2319-t">2</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2319-b"/><text x="79.0" y="39.0" className="ov2319-t">0</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2319-b"/><text x="113.0" y="39.0" className="ov2319-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2319-b"/><text x="45.0" y="73.0" className="ov2319-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2319-b"/><text x="79.0" y="73.0" className="ov2319-t">3</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2319-b"/><text x="113.0" y="73.0" className="ov2319-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2319-b"/><text x="45.0" y="107.0" className="ov2319-t">4</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2319-b"/><text x="79.0" y="107.0" className="ov2319-t">0</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2319-b"/><text x="113.0" y="107.0" className="ov2319-t">5</text></svg>
          <div className="ov2319-cap">A 3 by 3 matrix: check every cell</div>
        </div>
        <div className="ov2319-s ov2319-s1">
          <svg viewBox="0 0 340 170" className="ov2319-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2319-h"/><text x="45.0" y="39.0" className="ov2319-t">2</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2319-b"/><text x="79.0" y="39.0" className="ov2319-t">0</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2319-b"/><text x="113.0" y="39.0" className="ov2319-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2319-b"/><text x="45.0" y="73.0" className="ov2319-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2319-h"/><text x="79.0" y="73.0" className="ov2319-t">3</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2319-b"/><text x="113.0" y="73.0" className="ov2319-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2319-b"/><text x="45.0" y="107.0" className="ov2319-t">4</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2319-b"/><text x="79.0" y="107.0" className="ov2319-t">0</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2319-h"/><text x="113.0" y="107.0" className="ov2319-t">5</text></svg>
          <div className="ov2319-cap">Diagonal cells must be nonzero: they are 2, 3, 5</div>
        </div>
        <div className="ov2319-s ov2319-s2">
          <svg viewBox="0 0 340 170" className="ov2319-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2319-h"/><text x="45.0" y="39.0" className="ov2319-t">2</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2319-b"/><text x="79.0" y="39.0" className="ov2319-t">0</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2319-f"/><text x="113.0" y="39.0" className="ov2319-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2319-b"/><text x="45.0" y="73.0" className="ov2319-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2319-h"/><text x="79.0" y="73.0" className="ov2319-t">3</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2319-b"/><text x="113.0" y="73.0" className="ov2319-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2319-f"/><text x="45.0" y="107.0" className="ov2319-t">4</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2319-b"/><text x="79.0" y="107.0" className="ov2319-t">0</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2319-h"/><text x="113.0" y="107.0" className="ov2319-t">5</text><text x="230" y="80" className="ov2319-t">not an X</text></svg>
          <div className="ov2319-cap">Other cells must be zero: the 1 and 4 break the pattern</div>
        </div>
      </div>
      <div className="ov2319-goal">Goal: a square matrix is an X-matrix when both diagonals are nonzero and every other cell is zero</div>
    </div>
  )
}
