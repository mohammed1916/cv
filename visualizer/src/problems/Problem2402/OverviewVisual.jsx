const css = `
.ov2402{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2402-title{font-size:0.9rem;color:var(--text-dim)}
.ov2402-stage{display:grid}
.ov2402-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2402-svg{width:100%;height:auto;max-height:190px}
.ov2402-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2402-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2402-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2402-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2402-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2402-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2402-f{fill:var(--primary)}
.ov2402-p{transform-box:fill-box;transform-origin:center;animation:ov2402-pulse 1.6s ease-in-out infinite}
.ov2402-m{animation:ov2402-mv 2s ease-in-out infinite}
.ov2402-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2402-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2402-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2402-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2402-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2402-s0{animation-name:ov2402-k0}
@keyframes ov2402-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2402-s1{animation-name:ov2402-k1}
@keyframes ov2402-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2402-s2{animation-name:ov2402-k2}
@media (prefers-reduced-motion: reduce){.ov2402-s{animation:none!important;opacity:0}.ov2402-s2{animation:none!important;opacity:1}.ov2402-m,.ov2402-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2402" role="img" aria-label="Meeting Rooms III: give each meeting the lowest free room, or delay it until a room frees, and report the busiest room">
      <style>{css}</style>
      <div className="ov2402-title">Meeting Rooms III</div>
      <div className="ov2402-stage">
        <div className="ov2402-s ov2402-s0">
          <svg viewBox="0 0 340 170" className="ov2402-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2402-b"/><text x="147.0" y="75.0" className="ov2402-t">room 0</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2402-b"/><text x="247.0" y="75.0" className="ov2402-t">room 1</text><text x="170" y="120" className="ov2402-d">meetings sorted by start</text></svg>
          <div className="ov2402-cap">Two rooms; meetings (start, end) arrive in start order</div>
        </div>
        <div className="ov2402-s ov2402-s1">
          <svg viewBox="0 0 340 170" className="ov2402-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2402-h"/><text x="147.0" y="75.0" className="ov2402-t">room 0 busy</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2402-h"/><text x="247.0" y="75.0" className="ov2402-t">room 1 busy</text></svg>
          <div className="ov2402-cap">First meeting takes room 0, second takes room 1</div>
        </div>
        <div className="ov2402-s ov2402-s2">
          <svg viewBox="0 0 340 170" className="ov2402-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2402-h"/><text x="147.0" y="75.0" className="ov2402-t">room 0: 2</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2402-b"/><text x="247.0" y="75.0" className="ov2402-t">room 1: 1</text><text x="170" y="160" className="ov2402-t">answer room 0</text></svg>
          <div className="ov2402-cap">Third meeting waits for the earliest room to free; room 0 is busiest</div>
        </div>
      </div>
      <div className="ov2402-goal">Goal: give each meeting the lowest free room, or delay it until a room frees, and report the busiest room</div>
    </div>
  )
}
