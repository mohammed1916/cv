const css = `
.ov2487{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2487-title{font-size:0.9rem;color:var(--text-dim)}
.ov2487-stage{display:grid}
.ov2487-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2487-svg{width:100%;height:auto;max-height:190px}
.ov2487-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2487-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2487-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2487-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2487-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2487-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2487-f{fill:var(--primary)}
.ov2487-p{transform-box:fill-box;transform-origin:center;animation:ov2487-pulse 1.6s ease-in-out infinite}
.ov2487-m{animation:ov2487-mv 2s ease-in-out infinite}
.ov2487-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2487-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2487-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2487-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2487-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2487-s0{animation-name:ov2487-k0}
@keyframes ov2487-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2487-s1{animation-name:ov2487-k1}
@keyframes ov2487-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2487-s2{animation-name:ov2487-k2}
@media (prefers-reduced-motion: reduce){.ov2487-s{animation:none!important;opacity:0}.ov2487-s2{animation:none!important;opacity:1}.ov2487-m,.ov2487-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2487" role="img" aria-label="Remove Nodes From Linked List: remove every linked-list node that has a strictly larger value somewhere to its right, scanning from the right with a monotonic stack">
      <style>{css}</style>
      <div className="ov2487-title">Remove Nodes From Linked List</div>
      <div className="ov2487-stage">
        <div className="ov2487-s ov2487-s0">
          <svg viewBox="0 0 340 170" className="ov2487-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2487-b"/><text x="65.0" y="75.0" className="ov2487-t">5</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2487-b"/><text x="121.0" y="75.0" className="ov2487-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2487-b"/><text x="177.0" y="75.0" className="ov2487-t">13</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2487-b"/><text x="233.0" y="75.0" className="ov2487-t">3</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2487-b"/><text x="289.0" y="75.0" className="ov2487-t">8</text></svg>
          <div className="ov2487-cap">List 5 2 13 3 8 read left to right</div>
        </div>
        <div className="ov2487-s ov2487-s1">
          <svg viewBox="0 0 340 170" className="ov2487-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2487-b"/><text x="65.0" y="75.0" className="ov2487-t">5</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2487-b"/><text x="121.0" y="75.0" className="ov2487-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2487-b"/><text x="177.0" y="75.0" className="ov2487-t">13</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2487-f"/><text x="233.0" y="75.0" className="ov2487-t">3</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2487-h"/><text x="289.0" y="75.0" className="ov2487-t">8</text><text x="170" y="140" className="ov2487-d">3 removed</text></svg>
          <div className="ov2487-cap">Scan from the right: 8 stays; 3 is smaller than 8, so it goes</div>
        </div>
        <div className="ov2487-s ov2487-s2">
          <svg viewBox="0 0 340 170" className="ov2487-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2487-f"/><text x="65.0" y="75.0" className="ov2487-t">5</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2487-f"/><text x="121.0" y="75.0" className="ov2487-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2487-h"/><text x="177.0" y="75.0" className="ov2487-t">13</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2487-f"/><text x="233.0" y="75.0" className="ov2487-t">3</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2487-h"/><text x="289.0" y="75.0" className="ov2487-t">8</text><text x="170" y="160" className="ov2487-t">answer 13 8</text></svg>
          <div className="ov2487-cap">13 stays; 2 and 5 are smaller than 13 so they go; kept: 13 8</div>
        </div>
      </div>
      <div className="ov2487-goal">Goal: remove every linked-list node that has a strictly larger value somewhere to its right, scanning from the right with a monotonic stack</div>
    </div>
  )
}
