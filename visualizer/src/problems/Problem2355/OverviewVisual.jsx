const css = `
.ov2355{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2355-title{font-size:0.9rem;color:var(--text-dim)}
.ov2355-stage{display:grid}
.ov2355-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2355-svg{width:100%;height:auto;max-height:190px}
.ov2355-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2355-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2355-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2355-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2355-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2355-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2355-f{fill:var(--primary)}
.ov2355-p{transform-box:fill-box;transform-origin:center;animation:ov2355-pulse 1.6s ease-in-out infinite}
.ov2355-m{animation:ov2355-mv 2s ease-in-out infinite}
.ov2355-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2355-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2355-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2355-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2355-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2355-s0{animation-name:ov2355-k0}
@keyframes ov2355-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2355-s1{animation-name:ov2355-k1}
@keyframes ov2355-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2355-s2{animation-name:ov2355-k2}
@media (prefers-reduced-motion: reduce){.ov2355-s{animation:none!important;opacity:0}.ov2355-s2{animation:none!important;opacity:1}.ov2355-m,.ov2355-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2355" role="img" aria-label="Maximum Number of Books You Can Take: take a contiguous shelf range whose counts strictly increase; a monotonic stack gives the best run ending at each shelf">
      <style>{css}</style>
      <div className="ov2355-title">Maximum Number of Books You Can Take</div>
      <div className="ov2355-stage">
        <div className="ov2355-s ov2355-s0">
          <svg viewBox="0 0 340 170" className="ov2355-svg" role="presentation"><rect x="40" y="70" width="46" height="80" rx="3" className="ov2355-b"/><text x="63.0" y="65" className="ov2355-d">8</text><rect x="98" y="100" width="46" height="50" rx="3" className="ov2355-b"/><text x="121.0" y="95" className="ov2355-d">5</text><rect x="156" y="130" width="46" height="20" rx="3" className="ov2355-b"/><text x="179.0" y="125" className="ov2355-d">2</text><rect x="214" y="90" width="46" height="60" rx="3" className="ov2355-b"/><text x="237.0" y="85" className="ov2355-d">6</text><line x1="34" y1="150" x2="272" y2="150" className="ov2355-l"/></svg>
          <div className="ov2355-cap">Shelves 8 5 2 6 with heights as limits</div>
        </div>
        <div className="ov2355-s ov2355-s1">
          <svg viewBox="0 0 340 170" className="ov2355-svg" role="presentation"><rect x="40" y="70" width="46" height="80" rx="3" className="ov2355-b"/><text x="63.0" y="65" className="ov2355-d">8</text><rect x="98" y="100" width="46" height="50" rx="3" className="ov2355-b"/><text x="121.0" y="95" className="ov2355-d">5</text><rect x="156" y="130" width="46" height="20" rx="3" className="ov2355-h"/><text x="179.0" y="125" className="ov2355-d">2</text><rect x="214" y="90" width="46" height="60" rx="3" className="ov2355-h"/><text x="237.0" y="85" className="ov2355-d">6</text><line x1="34" y1="150" x2="272" y2="150" className="ov2355-l"/></svg>
          <div className="ov2355-cap">A run must strictly increase going right, limited by the shortest shelf</div>
        </div>
        <div className="ov2355-s ov2355-s2">
          <svg viewBox="0 0 340 170" className="ov2355-svg" role="presentation"><rect x="40" y="70" width="46" height="80" rx="3" className="ov2355-b"/><text x="63.0" y="65" className="ov2355-d">8</text><rect x="98" y="100" width="46" height="50" rx="3" className="ov2355-b"/><text x="121.0" y="95" className="ov2355-d">5</text><rect x="156" y="130" width="46" height="20" rx="3" className="ov2355-a"/><text x="179.0" y="125" className="ov2355-d">2</text><rect x="214" y="90" width="46" height="60" rx="3" className="ov2355-a"/><text x="237.0" y="85" className="ov2355-d">6</text><line x1="34" y1="150" x2="272" y2="150" className="ov2355-l"/><text x="170" y="30" className="ov2355-t">best books: shelf range</text></svg>
          <div className="ov2355-cap">Best range from shelf 2 to 6 counted with the stack</div>
        </div>
      </div>
      <div className="ov2355-goal">Goal: take a contiguous shelf range whose counts strictly increase; a monotonic stack gives the best run ending at each shelf</div>
    </div>
  )
}
