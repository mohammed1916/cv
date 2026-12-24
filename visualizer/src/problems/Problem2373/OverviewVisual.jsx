const css = `
.ov2373{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2373-title{font-size:0.9rem;color:var(--text-dim)}
.ov2373-stage{display:grid}
.ov2373-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2373-svg{width:100%;height:auto;max-height:190px}
.ov2373-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2373-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2373-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2373-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2373-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2373-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2373-f{fill:var(--primary)}
.ov2373-p{transform-box:fill-box;transform-origin:center;animation:ov2373-pulse 1.6s ease-in-out infinite}
.ov2373-m{animation:ov2373-mv 2s ease-in-out infinite}
.ov2373-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2373-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2373-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2373-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2373-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2373-s0{animation-name:ov2373-k0}
@keyframes ov2373-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2373-s1{animation-name:ov2373-k1}
@keyframes ov2373-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2373-s2{animation-name:ov2373-k2}
@media (prefers-reduced-motion: reduce){.ov2373-s{animation:none!important;opacity:0}.ov2373-s2{animation:none!important;opacity:1}.ov2373-m,.ov2373-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2373" role="img" aria-label="Largest Local Values in a Matrix: slide a 3 by 3 window over the grid and keep the largest value under each window position">
      <style>{css}</style>
      <div className="ov2373-title">Largest Local Values in a Matrix</div>
      <div className="ov2373-stage">
        <div className="ov2373-s ov2373-s0">
          <svg viewBox="0 0 340 170" className="ov2373-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="45.0" y="39.0" className="ov2373-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="39.0" className="ov2373-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="39.0" className="ov2373-t">3</text><rect x="132" y="20" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="39.0" className="ov2373-t">4</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="45.0" y="73.0" className="ov2373-t">5</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="73.0" className="ov2373-t">6</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="73.0" className="ov2373-t">7</text><rect x="132" y="54" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="73.0" className="ov2373-t">8</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2373-h"/><text x="45.0" y="107.0" className="ov2373-t">9</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="107.0" className="ov2373-t">8</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="107.0" className="ov2373-t">7</text><rect x="132" y="88" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="107.0" className="ov2373-t">6</text><rect x="30" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="45.0" y="141.0" className="ov2373-t">5</text><rect x="64" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="79.0" y="141.0" className="ov2373-t">4</text><rect x="98" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="113.0" y="141.0" className="ov2373-t">3</text><rect x="132" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="141.0" className="ov2373-t">2</text></svg>
          <div className="ov2373-cap">A 4 by 4 grid; the first window covers the top-left 3 by 3</div>
        </div>
        <div className="ov2373-s ov2373-s1">
          <svg viewBox="0 0 340 170" className="ov2373-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="45.0" y="39.0" className="ov2373-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="39.0" className="ov2373-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="39.0" className="ov2373-t">3</text><rect x="132" y="20" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="39.0" className="ov2373-t">4</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="45.0" y="73.0" className="ov2373-t">5</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="73.0" className="ov2373-t">6</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="73.0" className="ov2373-t">7</text><rect x="132" y="54" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="73.0" className="ov2373-t">8</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2373-a"/><text x="45.0" y="107.0" className="ov2373-t">9</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="107.0" className="ov2373-t">8</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="107.0" className="ov2373-t">7</text><rect x="132" y="88" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="107.0" className="ov2373-t">6</text><rect x="30" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="45.0" y="141.0" className="ov2373-t">5</text><rect x="64" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="79.0" y="141.0" className="ov2373-t">4</text><rect x="98" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="113.0" y="141.0" className="ov2373-t">3</text><rect x="132" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="141.0" className="ov2373-t">2</text></svg>
          <div className="ov2373-cap">Largest in that window is 9</div>
        </div>
        <div className="ov2373-s ov2373-s2">
          <svg viewBox="0 0 340 170" className="ov2373-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2373-b"/><text x="45.0" y="39.0" className="ov2373-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="39.0" className="ov2373-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="39.0" className="ov2373-t">3</text><rect x="132" y="20" width="30" height="30" rx="4" className="ov2373-h"/><text x="147.0" y="39.0" className="ov2373-t">4</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2373-b"/><text x="45.0" y="73.0" className="ov2373-t">5</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="73.0" className="ov2373-t">6</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="73.0" className="ov2373-t">7</text><rect x="132" y="54" width="30" height="30" rx="4" className="ov2373-h"/><text x="147.0" y="73.0" className="ov2373-t">8</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2373-b"/><text x="45.0" y="107.0" className="ov2373-t">9</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2373-h"/><text x="79.0" y="107.0" className="ov2373-t">8</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2373-h"/><text x="113.0" y="107.0" className="ov2373-t">7</text><rect x="132" y="88" width="30" height="30" rx="4" className="ov2373-h"/><text x="147.0" y="107.0" className="ov2373-t">6</text><rect x="30" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="45.0" y="141.0" className="ov2373-t">5</text><rect x="64" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="79.0" y="141.0" className="ov2373-t">4</text><rect x="98" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="113.0" y="141.0" className="ov2373-t">3</text><rect x="132" y="122" width="30" height="30" rx="4" className="ov2373-b"/><text x="147.0" y="141.0" className="ov2373-t">2</text><text x="170" y="160" className="ov2373-d">output is 2 by 2</text></svg>
          <div className="ov2373-cap">Slide right: the window at column 1 keeps its largest in the output</div>
        </div>
      </div>
      <div className="ov2373-goal">Goal: slide a 3 by 3 window over the grid and keep the largest value under each window position</div>
    </div>
  )
}
