const css = `
.ov2428{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2428-title{font-size:0.9rem;color:var(--text-dim)}
.ov2428-stage{display:grid}
.ov2428-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2428-svg{width:100%;height:auto;max-height:190px}
.ov2428-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2428-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2428-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2428-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2428-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2428-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2428-f{fill:var(--primary)}
.ov2428-p{transform-box:fill-box;transform-origin:center;animation:ov2428-pulse 1.6s ease-in-out infinite}
.ov2428-m{animation:ov2428-mv 2s ease-in-out infinite}
.ov2428-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2428-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2428-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2428-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2428-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2428-s0{animation-name:ov2428-k0}
@keyframes ov2428-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2428-s1{animation-name:ov2428-k1}
@keyframes ov2428-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2428-s2{animation-name:ov2428-k2}
@media (prefers-reduced-motion: reduce){.ov2428-s{animation:none!important;opacity:0}.ov2428-s2{animation:none!important;opacity:1}.ov2428-m,.ov2428-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2428" role="img" aria-label="Maximum Sum of an Hourglass: slide a seven-cell hourglass over the grid, skipping the two middle-row corners, and keep the best sum">
      <style>{css}</style>
      <div className="ov2428-title">Maximum Sum of an Hourglass</div>
      <div className="ov2428-stage">
        <div className="ov2428-s ov2428-s0">
          <svg viewBox="0 0 340 170" className="ov2428-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="39.0" className="ov2428-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2428-b"/><text x="79.0" y="39.0" className="ov2428-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2428-b"/><text x="113.0" y="39.0" className="ov2428-t">3</text><rect x="132" y="20" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="39.0" className="ov2428-t">4</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="73.0" className="ov2428-t">5</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="79.0" y="73.0" className="ov2428-t">6</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="113.0" y="73.0" className="ov2428-t">7</text><rect x="132" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="73.0" className="ov2428-t">8</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="107.0" className="ov2428-t">9</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2428-b"/><text x="79.0" y="107.0" className="ov2428-t">1</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2428-b"/><text x="113.0" y="107.0" className="ov2428-t">2</text><rect x="132" y="88" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="107.0" className="ov2428-t">3</text><rect x="30" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="141.0" className="ov2428-t">4</text><rect x="64" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="79.0" y="141.0" className="ov2428-t">5</text><rect x="98" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="113.0" y="141.0" className="ov2428-t">6</text><rect x="132" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="141.0" className="ov2428-t">7</text></svg>
          <div className="ov2428-cap">A small grid; the hourglass has a top row, a middle cell, and a bottom row</div>
        </div>
        <div className="ov2428-s ov2428-s1">
          <svg viewBox="0 0 340 170" className="ov2428-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2428-h"/><text x="45.0" y="39.0" className="ov2428-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2428-h"/><text x="79.0" y="39.0" className="ov2428-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2428-h"/><text x="113.0" y="39.0" className="ov2428-t">3</text><rect x="132" y="20" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="39.0" className="ov2428-t">4</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="73.0" className="ov2428-t">5</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2428-h"/><text x="79.0" y="73.0" className="ov2428-t">6</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="113.0" y="73.0" className="ov2428-t">7</text><rect x="132" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="73.0" className="ov2428-t">8</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2428-h"/><text x="45.0" y="107.0" className="ov2428-t">9</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2428-h"/><text x="79.0" y="107.0" className="ov2428-t">1</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2428-h"/><text x="113.0" y="107.0" className="ov2428-t">2</text><rect x="132" y="88" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="107.0" className="ov2428-t">3</text><rect x="30" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="141.0" className="ov2428-t">4</text><rect x="64" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="79.0" y="141.0" className="ov2428-t">5</text><rect x="98" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="113.0" y="141.0" className="ov2428-t">6</text><rect x="132" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="141.0" className="ov2428-t">7</text></svg>
          <div className="ov2428-cap">Hourglass at the top-left: 1+2+3, 6, 9+1+2 = 24</div>
        </div>
        <div className="ov2428-s ov2428-s2">
          <svg viewBox="0 0 340 170" className="ov2428-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="39.0" className="ov2428-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2428-a"/><text x="79.0" y="39.0" className="ov2428-t">2</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2428-a"/><text x="113.0" y="39.0" className="ov2428-t">3</text><rect x="132" y="20" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="39.0" className="ov2428-t">4</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="73.0" className="ov2428-t">5</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2428-a"/><text x="79.0" y="73.0" className="ov2428-t">6</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2428-a"/><text x="113.0" y="73.0" className="ov2428-t">7</text><rect x="132" y="54" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="73.0" className="ov2428-t">8</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2428-a"/><text x="45.0" y="107.0" className="ov2428-t">9</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2428-a"/><text x="79.0" y="107.0" className="ov2428-t">1</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2428-a"/><text x="113.0" y="107.0" className="ov2428-t">2</text><rect x="132" y="88" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="107.0" className="ov2428-t">3</text><rect x="30" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="45.0" y="141.0" className="ov2428-t">4</text><rect x="64" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="79.0" y="141.0" className="ov2428-t">5</text><rect x="98" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="113.0" y="141.0" className="ov2428-t">6</text><rect x="132" y="122" width="30" height="30" rx="4" className="ov2428-b"/><text x="147.0" y="141.0" className="ov2428-t">7</text><text x="170" y="160" className="ov2428-t">best sum</text></svg>
          <div className="ov2428-cap">Best hourglass found by sliding it; answer is its sum</div>
        </div>
      </div>
      <div className="ov2428-goal">Goal: slide a seven-cell hourglass over the grid, skipping the two middle-row corners, and keep the best sum</div>
    </div>
  )
}
