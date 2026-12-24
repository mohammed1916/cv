const css = `
.ov2387{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2387-title{font-size:0.9rem;color:var(--text-dim)}
.ov2387-stage{display:grid}
.ov2387-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2387-svg{width:100%;height:auto;max-height:190px}
.ov2387-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2387-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2387-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2387-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2387-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2387-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2387-f{fill:var(--primary)}
.ov2387-p{transform-box:fill-box;transform-origin:center;animation:ov2387-pulse 1.6s ease-in-out infinite}
.ov2387-m{animation:ov2387-mv 2s ease-in-out infinite}
.ov2387-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2387-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2387-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2387-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2387-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2387-s0{animation-name:ov2387-k0}
@keyframes ov2387-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2387-s1{animation-name:ov2387-k1}
@keyframes ov2387-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2387-s2{animation-name:ov2387-k2}
@media (prefers-reduced-motion: reduce){.ov2387-s{animation:none!important;opacity:0}.ov2387-s2{animation:none!important;opacity:1}.ov2387-m,.ov2387-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2387" role="img" aria-label="Median of a Row Wise Sorted Matrix: binary search on the value; count elements at most mid in each sorted row until the smallest qualifying value remains">
      <style>{css}</style>
      <div className="ov2387-title">Median of a Row Wise Sorted Matrix</div>
      <div className="ov2387-stage">
        <div className="ov2387-s ov2387-s0">
          <svg viewBox="0 0 340 170" className="ov2387-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2387-b"/><text x="45.0" y="39.0" className="ov2387-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2387-b"/><text x="79.0" y="39.0" className="ov2387-t">4</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="39.0" className="ov2387-t">6</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2387-b"/><text x="45.0" y="73.0" className="ov2387-t">2</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2387-b"/><text x="79.0" y="73.0" className="ov2387-t">5</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="73.0" className="ov2387-t">7</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2387-b"/><text x="45.0" y="107.0" className="ov2387-t">3</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2387-b"/><text x="79.0" y="107.0" className="ov2387-t">8</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="107.0" className="ov2387-t">9</text></svg>
          <div className="ov2387-cap">Sorted rows; the median is the middle value of all cells</div>
        </div>
        <div className="ov2387-s ov2387-s1">
          <svg viewBox="0 0 340 170" className="ov2387-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2387-h"/><text x="45.0" y="39.0" className="ov2387-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2387-h"/><text x="79.0" y="39.0" className="ov2387-t">4</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="39.0" className="ov2387-t">6</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2387-h"/><text x="45.0" y="73.0" className="ov2387-t">2</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2387-h"/><text x="79.0" y="73.0" className="ov2387-t">5</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="73.0" className="ov2387-t">7</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2387-h"/><text x="45.0" y="107.0" className="ov2387-t">3</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2387-b"/><text x="79.0" y="107.0" className="ov2387-t">8</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="107.0" className="ov2387-t">9</text><text x="170" y="160" className="ov2387-d">count 5 of 9</text></svg>
          <div className="ov2387-cap">Guess mid 5: count cells at most 5 across rows</div>
        </div>
        <div className="ov2387-s ov2387-s2">
          <svg viewBox="0 0 340 170" className="ov2387-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2387-b"/><text x="45.0" y="39.0" className="ov2387-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2387-b"/><text x="79.0" y="39.0" className="ov2387-t">4</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="39.0" className="ov2387-t">6</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2387-b"/><text x="45.0" y="73.0" className="ov2387-t">2</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2387-a"/><text x="79.0" y="73.0" className="ov2387-t">5</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="73.0" className="ov2387-t">7</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2387-b"/><text x="45.0" y="107.0" className="ov2387-t">3</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2387-b"/><text x="79.0" y="107.0" className="ov2387-t">8</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2387-b"/><text x="113.0" y="107.0" className="ov2387-t">9</text><text x="170" y="160" className="ov2387-t">median 5</text></svg>
          <div className="ov2387-cap">Count of cells at most mid reaches the middle, so median is 5</div>
        </div>
      </div>
      <div className="ov2387-goal">Goal: binary search on the value; count elements at most mid in each sorted row until the smallest qualifying value remains</div>
    </div>
  )
}
