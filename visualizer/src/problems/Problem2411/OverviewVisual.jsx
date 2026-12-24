const css = `
.ov2411{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2411-title{font-size:0.9rem;color:var(--text-dim)}
.ov2411-stage{display:grid}
.ov2411-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2411-svg{width:100%;height:auto;max-height:190px}
.ov2411-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2411-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2411-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2411-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2411-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2411-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2411-f{fill:var(--primary)}
.ov2411-p{transform-box:fill-box;transform-origin:center;animation:ov2411-pulse 1.6s ease-in-out infinite}
.ov2411-m{animation:ov2411-mv 2s ease-in-out infinite}
.ov2411-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2411-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2411-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2411-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2411-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2411-s0{animation-name:ov2411-k0}
@keyframes ov2411-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2411-s1{animation-name:ov2411-k1}
@keyframes ov2411-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2411-s2{animation-name:ov2411-k2}
@media (prefers-reduced-motion: reduce){.ov2411-s{animation:none!important;opacity:0}.ov2411-s2{animation:none!important;opacity:1}.ov2411-m,.ov2411-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2411" role="img" aria-label="Smallest Subarrays With Maximum Bitwise OR: for each start find the shortest subarray reaching that start's suffix maximum OR, tracking the last position of each bit">
      <style>{css}</style>
      <div className="ov2411-title">Smallest Subarrays With Maximum Bitwise OR</div>
      <div className="ov2411-stage">
        <div className="ov2411-s ov2411-s0">
          <svg viewBox="0 0 340 170" className="ov2411-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2411-b"/><text x="65.0" y="75.0" className="ov2411-t">1</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2411-b"/><text x="121.0" y="75.0" className="ov2411-t">0</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2411-b"/><text x="177.0" y="75.0" className="ov2411-t">2</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2411-b"/><text x="233.0" y="75.0" className="ov2411-t">1</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2411-b"/><text x="289.0" y="75.0" className="ov2411-t">3</text></svg>
          <div className="ov2411-cap">Values 1 0 2 1 3 with binary bits</div>
        </div>
        <div className="ov2411-s ov2411-s1">
          <svg viewBox="0 0 340 170" className="ov2411-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2411-h"/><text x="65.0" y="75.0" className="ov2411-t">1</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2411-h"/><text x="121.0" y="75.0" className="ov2411-t">0</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2411-h"/><text x="177.0" y="75.0" className="ov2411-t">2</text><text x="170" y="130" className="ov2411-d">OR reaches 3</text></svg>
          <div className="ov2411-cap">From index 0 the OR grows to 3 at index 2 (bits 1 and 2)</div>
        </div>
        <div className="ov2411-s ov2411-s2">
          <svg viewBox="0 0 340 170" className="ov2411-svg" role="presentation"><rect x="40" y="100" width="50" height="40" rx="6" className="ov2411-a"/><text x="65.0" y="125.0" className="ov2411-t">3</text><rect x="96" y="100" width="50" height="40" rx="6" className="ov2411-a"/><text x="121.0" y="125.0" className="ov2411-t">2</text><rect x="152" y="100" width="50" height="40" rx="6" className="ov2411-a"/><text x="177.0" y="125.0" className="ov2411-t">2</text><rect x="208" y="100" width="50" height="40" rx="6" className="ov2411-a"/><text x="233.0" y="125.0" className="ov2411-t">2</text><rect x="264" y="100" width="50" height="40" rx="6" className="ov2411-a"/><text x="289.0" y="125.0" className="ov2411-t">1</text><text x="170" y="160" className="ov2411-t">answer list</text></svg>
          <div className="ov2411-cap">Shortest subarray per start: 3, 2, 2, 2, 1</div>
        </div>
      </div>
      <div className="ov2411-goal">Goal: for each start find the shortest subarray reaching that start's suffix maximum OR, tracking the last position of each bit</div>
    </div>
  )
}
