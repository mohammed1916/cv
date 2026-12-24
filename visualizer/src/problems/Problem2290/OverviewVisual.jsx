const css = `
.ov2290{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2290-title{font-size:0.9rem;color:var(--text-dim)}
.ov2290-stage{display:grid}
.ov2290-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2290-svg{width:100%;height:auto;max-height:190px}
.ov2290-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2290-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2290-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2290-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2290-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2290-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2290-f{fill:var(--primary)}
.ov2290-p{transform-box:fill-box;transform-origin:center;animation:ov2290-pulse 1.6s ease-in-out infinite}
.ov2290-m{animation:ov2290-mv 2s ease-in-out infinite}
.ov2290-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2290-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2290-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2290-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2290-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2290-s0{animation-name:ov2290-k0}
@keyframes ov2290-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2290-s1{animation-name:ov2290-k1}
@keyframes ov2290-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2290-s2{animation-name:ov2290-k2}
@keyframes ov2290-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2290-s3{animation-name:ov2290-k3}
@media (prefers-reduced-motion: reduce){.ov2290-s{animation:none!important;opacity:0}.ov2290-s3{animation:none!important;opacity:1}.ov2290-m,.ov2290-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2290" role="img" aria-label="Minimum Obstacle Removal to Reach Corner: free cells join the front of the deque and obstacles join the back, so the first arrival at the corner is cheapest">
      <style>{css}</style>
      <div className="ov2290-title">Minimum Obstacle Removal to Reach Corner</div>
      <div className="ov2290-stage">
        <div className="ov2290-s ov2290-s0">
          <svg viewBox="0 0 340 190" className="ov2290-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2290-h"/><text x="45.0" y="39.0" className="ov2290-t">0</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2290-f"/><text x="79.0" y="39.0" className="ov2290-t">1</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="39.0" className="ov2290-t">0</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2290-b"/><text x="45.0" y="73.0" className="ov2290-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2290-f"/><text x="79.0" y="73.0" className="ov2290-t">1</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="73.0" className="ov2290-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2290-b"/><text x="45.0" y="107.0" className="ov2290-t">0</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2290-b"/><text x="79.0" y="107.0" className="ov2290-t">0</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="107.0" className="ov2290-t">0</text></svg>
          <div className="ov2290-cap">Start at the top-left corner with cost 0</div>
        </div>
        <div className="ov2290-s ov2290-s1">
          <svg viewBox="0 0 340 190" className="ov2290-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2290-b"/><text x="45.0" y="39.0" className="ov2290-t">0</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2290-f"/><text x="79.0" y="39.0" className="ov2290-t">1</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="39.0" className="ov2290-t">0</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2290-h"/><text x="45.0" y="73.0" className="ov2290-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2290-f"/><text x="79.0" y="73.0" className="ov2290-t">1</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="73.0" className="ov2290-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2290-h"/><text x="45.0" y="107.0" className="ov2290-t">0</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2290-b"/><text x="79.0" y="107.0" className="ov2290-t">0</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="107.0" className="ov2290-t">0</text></svg>
          <div className="ov2290-cap">Free neighbours (cost 0) go to the front of the deque</div>
        </div>
        <div className="ov2290-s ov2290-s2">
          <svg viewBox="0 0 340 190" className="ov2290-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2290-b"/><text x="45.0" y="39.0" className="ov2290-t">0</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2290-f"/><text x="79.0" y="39.0" className="ov2290-t">1</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="39.0" className="ov2290-t">0</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2290-b"/><text x="45.0" y="73.0" className="ov2290-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2290-f"/><text x="79.0" y="73.0" className="ov2290-t">1</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="73.0" className="ov2290-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2290-b"/><text x="45.0" y="107.0" className="ov2290-t">0</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2290-h"/><text x="79.0" y="107.0" className="ov2290-t">0</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2290-h"/><text x="113.0" y="107.0" className="ov2290-t">0</text></svg>
          <div className="ov2290-cap">Obstacles (cost 1) wait at the back and are used only when needed</div>
        </div>
        <div className="ov2290-s ov2290-s3">
          <svg viewBox="0 0 340 190" className="ov2290-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2290-a"/><text x="45.0" y="39.0" className="ov2290-t">0</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2290-f"/><text x="79.0" y="39.0" className="ov2290-t">1</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="39.0" className="ov2290-t">0</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2290-a"/><text x="45.0" y="73.0" className="ov2290-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2290-f"/><text x="79.0" y="73.0" className="ov2290-t">1</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2290-b"/><text x="113.0" y="73.0" className="ov2290-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2290-a"/><text x="45.0" y="107.0" className="ov2290-t">0</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2290-a"/><text x="79.0" y="107.0" className="ov2290-t">0</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2290-a"/><text x="113.0" y="107.0" className="ov2290-t">0</text></svg>
          <div className="ov2290-cap">Route along free cells reaches the bottom-right with 0 obstacles removed</div>
        </div>
      </div>
      <div className="ov2290-goal">Goal: free cells join the front of the deque and obstacles join the back, so the first arrival at the corner is cheapest</div>
    </div>
  )
}
