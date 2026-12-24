const css = `
.ov2476{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2476-title{font-size:0.9rem;color:var(--text-dim)}
.ov2476-stage{display:grid}
.ov2476-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2476-svg{width:100%;height:auto;max-height:190px}
.ov2476-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2476-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2476-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2476-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2476-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2476-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2476-f{fill:var(--primary)}
.ov2476-p{transform-box:fill-box;transform-origin:center;animation:ov2476-pulse 1.6s ease-in-out infinite}
.ov2476-m{animation:ov2476-mv 2s ease-in-out infinite}
.ov2476-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2476-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2476-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2476-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2476-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2476-s0{animation-name:ov2476-k0}
@keyframes ov2476-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2476-s1{animation-name:ov2476-k1}
@keyframes ov2476-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2476-s2{animation-name:ov2476-k2}
@media (prefers-reduced-motion: reduce){.ov2476-s{animation:none!important;opacity:0}.ov2476-s2{animation:none!important;opacity:1}.ov2476-m,.ov2476-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2476" role="img" aria-label="Closest Nodes Queries in a Binary Search Tree: read the tree values in sorted order, then binary search for the largest value at most each query and the smallest value at least it">
      <style>{css}</style>
      <div className="ov2476-title">Closest Nodes Queries in a Binary Search Tree</div>
      <div className="ov2476-stage">
        <div className="ov2476-s ov2476-s0">
          <svg viewBox="0 0 340 170" className="ov2476-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2476-b"/><text x="85.0" y="75.0" className="ov2476-t">2</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2476-b"/><text x="141.0" y="75.0" className="ov2476-t">5</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2476-b"/><text x="197.0" y="75.0" className="ov2476-t">8</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2476-b"/><text x="253.0" y="75.0" className="ov2476-t">12</text></svg>
          <div className="ov2476-cap">Sorted tree values 2 5 8 12; query 9</div>
        </div>
        <div className="ov2476-s ov2476-s1">
          <svg viewBox="0 0 340 170" className="ov2476-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2476-b"/><text x="85.0" y="75.0" className="ov2476-t">2</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2476-b"/><text x="141.0" y="75.0" className="ov2476-t">5</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2476-h"/><text x="197.0" y="75.0" className="ov2476-t">8</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2476-h"/><text x="253.0" y="75.0" className="ov2476-t">12</text><text x="170" y="140" className="ov2476-d">binary search both sides</text></svg>
          <div className="ov2476-cap">Largest value at most 9 is 8; smallest value at least 9 is 12</div>
        </div>
        <div className="ov2476-s ov2476-s2">
          <svg viewBox="0 0 340 170" className="ov2476-svg" role="presentation"><rect x="120" y="110" width="54" height="40" rx="6" className="ov2476-a"/><text x="147.0" y="135.0" className="ov2476-t">8</text><rect x="180" y="110" width="54" height="40" rx="6" className="ov2476-a"/><text x="207.0" y="135.0" className="ov2476-t">12</text><text x="170" y="160" className="ov2476-t">answer 8 12</text></svg>
          <div className="ov2476-cap">Answer for query 9: [8, 12]</div>
        </div>
      </div>
      <div className="ov2476-goal">Goal: read the tree values in sorted order, then binary search for the largest value at most each query and the smallest value at least it</div>
    </div>
  )
}
