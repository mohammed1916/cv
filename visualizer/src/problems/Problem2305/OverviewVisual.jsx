const css = `
.ov2305{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2305-title{font-size:0.9rem;color:var(--text-dim)}
.ov2305-stage{display:grid}
.ov2305-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2305-svg{width:100%;height:auto;max-height:190px}
.ov2305-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2305-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2305-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2305-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2305-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2305-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2305-f{fill:var(--primary)}
.ov2305-p{transform-box:fill-box;transform-origin:center;animation:ov2305-pulse 1.6s ease-in-out infinite}
.ov2305-m{animation:ov2305-mv 2s ease-in-out infinite}
.ov2305-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2305-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2305-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2305-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2305-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2305-s0{animation-name:ov2305-k0}
@keyframes ov2305-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2305-s1{animation-name:ov2305-k1}
@keyframes ov2305-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2305-s2{animation-name:ov2305-k2}
@keyframes ov2305-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2305-s3{animation-name:ov2305-k3}
@media (prefers-reduced-motion: reduce){.ov2305-s{animation:none!important;opacity:0}.ov2305-s3{animation:none!important;opacity:1}.ov2305-m,.ov2305-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2305" role="img" aria-label="Fair Distribution of Cookies: assign each cookie bag to a child, try every split, and skip branches that cannot beat the best unfairness so far">
      <style>{css}</style>
      <div className="ov2305-title">Fair Distribution of Cookies</div>
      <div className="ov2305-stage">
        <div className="ov2305-s ov2305-s0">
          <svg viewBox="0 0 340 170" className="ov2305-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="45.0" y="75.0" className="ov2305-t">8</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="101.0" y="75.0" className="ov2305-t">15</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="157.0" y="75.0" className="ov2305-t">10</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="213.0" y="75.0" className="ov2305-t">20</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="269.0" y="75.0" className="ov2305-t">8</text></svg>
          <div className="ov2305-cap">Bags 8, 15, 10, 20, 8 go to 2 children; the unfairness is the largest total</div>
        </div>
        <div className="ov2305-s ov2305-s1">
          <svg viewBox="0 0 340 170" className="ov2305-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2305-h"/><text x="45.0" y="75.0" className="ov2305-t">8</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2305-h"/><text x="101.0" y="75.0" className="ov2305-t">15</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2305-h"/><text x="157.0" y="75.0" className="ov2305-t">10</text><rect x="200" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="225.0" y="75.0" className="ov2305-t">20</text><rect x="256" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="281.0" y="75.0" className="ov2305-t">8</text><text x="170" y="130" className="ov2305-t">unfairness 33</text></svg>
          <div className="ov2305-cap">Try: child A takes 8, 15, 10 (total 33), child B takes 20, 8 (28)</div>
        </div>
        <div className="ov2305-s ov2305-s2">
          <svg viewBox="0 0 340 170" className="ov2305-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2305-h"/><text x="45.0" y="75.0" className="ov2305-t">8</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="101.0" y="75.0" className="ov2305-t">15</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="157.0" y="75.0" className="ov2305-t">10</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="213.0" y="75.0" className="ov2305-t">20</text><rect x="244" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="269.0" y="75.0" className="ov2305-t">8</text><text x="170" y="130" className="ov2305-d">pruned</text></svg>
          <div className="ov2305-cap">Branch with A at 33 cannot beat the best, so the search prunes it</div>
        </div>
        <div className="ov2305-s ov2305-s3">
          <svg viewBox="0 0 340 170" className="ov2305-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2305-h"/><text x="85.0" y="75.0" className="ov2305-t">8</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2305-h"/><text x="141.0" y="75.0" className="ov2305-t">20</text><rect x="200" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="225.0" y="75.0" className="ov2305-t">15</text><rect x="256" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="281.0" y="75.0" className="ov2305-t">10</text><rect x="312" y="50" width="50" height="40" rx="6" className="ov2305-b"/><text x="337.0" y="75.0" className="ov2305-t">8</text><text x="170" y="130" className="ov2305-t">best unfairness found</text></svg>
          <div className="ov2305-cap">Keep the split whose largest child total is smallest</div>
        </div>
      </div>
      <div className="ov2305-goal">Goal: assign each cookie bag to a child, try every split, and skip branches that cannot beat the best unfairness so far</div>
    </div>
  )
}
