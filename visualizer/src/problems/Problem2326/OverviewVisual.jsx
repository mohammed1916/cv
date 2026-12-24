const css = `
.ov2326{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2326-title{font-size:0.9rem;color:var(--text-dim)}
.ov2326-stage{display:grid}
.ov2326-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2326-svg{width:100%;height:auto;max-height:190px}
.ov2326-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2326-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2326-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2326-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2326-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2326-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2326-f{fill:var(--primary)}
.ov2326-p{transform-box:fill-box;transform-origin:center;animation:ov2326-pulse 1.6s ease-in-out infinite}
.ov2326-m{animation:ov2326-mv 2s ease-in-out infinite}
.ov2326-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2326-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2326-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2326-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2326-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2326-s0{animation-name:ov2326-k0}
@keyframes ov2326-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2326-s1{animation-name:ov2326-k1}
@keyframes ov2326-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2326-s2{animation-name:ov2326-k2}
@media (prefers-reduced-motion: reduce){.ov2326-s{animation:none!important;opacity:0}.ov2326-s2{animation:none!important;opacity:1}.ov2326-m,.ov2326-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2326" role="img" aria-label="Spiral Matrix IV: walk the rings from the outside in, writing list values along the spiral and filling any cell left over with minus one">
      <style>{css}</style>
      <div className="ov2326-title">Spiral Matrix IV</div>
      <div className="ov2326-stage">
        <div className="ov2326-s ov2326-s0">
          <svg viewBox="0 0 340 170" className="ov2326-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2326-b"/><rect x="64" y="20" width="30" height="30" rx="4" className="ov2326-b"/><rect x="98" y="20" width="30" height="30" rx="4" className="ov2326-b"/><rect x="132" y="20" width="30" height="30" rx="4" className="ov2326-b"/><rect x="30" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="64" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="98" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="132" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="30" y="88" width="30" height="30" rx="4" className="ov2326-b"/><rect x="64" y="88" width="30" height="30" rx="4" className="ov2326-b"/><rect x="98" y="88" width="30" height="30" rx="4" className="ov2326-b"/><rect x="132" y="88" width="30" height="30" rx="4" className="ov2326-b"/></svg>
          <div className="ov2326-cap">A 3 by 4 grid and the list 1 2 3 4 5 6 7 8 9</div>
        </div>
        <div className="ov2326-s ov2326-s1">
          <svg viewBox="0 0 340 170" className="ov2326-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2326-h"/><text x="45.0" y="39.0" className="ov2326-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2326-h"/><text x="79.0" y="39.0" className="ov2326-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2326-h"/><text x="113.0" y="39.0" className="ov2326-t">3</text><rect x="132" y="20" width="30" height="30" rx="4" className="ov2326-h"/><text x="147.0" y="39.0" className="ov2326-t">4</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="64" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="98" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="132" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="30" y="88" width="30" height="30" rx="4" className="ov2326-b"/><rect x="64" y="88" width="30" height="30" rx="4" className="ov2326-b"/><rect x="98" y="88" width="30" height="30" rx="4" className="ov2326-b"/><rect x="132" y="88" width="30" height="30" rx="4" className="ov2326-b"/></svg>
          <div className="ov2326-cap">Top row goes left to right: 1 2 3 4 are written</div>
        </div>
        <div className="ov2326-s ov2326-s2">
          <svg viewBox="0 0 340 170" className="ov2326-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2326-b"/><text x="45.0" y="39.0" className="ov2326-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2326-b"/><text x="79.0" y="39.0" className="ov2326-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2326-b"/><text x="113.0" y="39.0" className="ov2326-t">3</text><rect x="132" y="20" width="30" height="30" rx="4" className="ov2326-b"/><text x="147.0" y="39.0" className="ov2326-t">4</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2326-b"/><text x="45.0" y="73.0" className="ov2326-t">5</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="98" y="54" width="30" height="30" rx="4" className="ov2326-b"/><rect x="132" y="54" width="30" height="30" rx="4" className="ov2326-h"/><text x="147.0" y="73.0" className="ov2326-t">6</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2326-h"/><text x="45.0" y="107.0" className="ov2326-t">9</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2326-h"/><text x="79.0" y="107.0" className="ov2326-t">8</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2326-h"/><text x="113.0" y="107.0" className="ov2326-t">7</text><rect x="132" y="88" width="30" height="30" rx="4" className="ov2326-b"/><text x="170" y="150" className="ov2326-d">unused cell gets -1</text></svg>
          <div className="ov2326-cap">Right column then bottom row and back, filling in the spiral</div>
        </div>
      </div>
      <div className="ov2326-goal">Goal: walk the rings from the outside in, writing list values along the spiral and filling any cell left over with minus one</div>
    </div>
  )
}
