const css = `
.ov2381{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2381-title{font-size:0.9rem;color:var(--text-dim)}
.ov2381-stage{display:grid}
.ov2381-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2381-svg{width:100%;height:auto;max-height:190px}
.ov2381-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2381-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2381-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2381-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2381-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2381-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2381-f{fill:var(--primary)}
.ov2381-p{transform-box:fill-box;transform-origin:center;animation:ov2381-pulse 1.6s ease-in-out infinite}
.ov2381-m{animation:ov2381-mv 2s ease-in-out infinite}
.ov2381-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2381-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2381-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2381-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2381-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2381-s0{animation-name:ov2381-k0}
@keyframes ov2381-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2381-s1{animation-name:ov2381-k1}
@keyframes ov2381-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2381-s2{animation-name:ov2381-k2}
@media (prefers-reduced-motion: reduce){.ov2381-s{animation:none!important;opacity:0}.ov2381-s2{animation:none!important;opacity:1}.ov2381-m,.ov2381-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2381" role="img" aria-label="Shifting Letters II: record each range shift at its two endpoints in a difference array, then move every letter by the running net shift">
      <style>{css}</style>
      <div className="ov2381-title">Shifting Letters II</div>
      <div className="ov2381-stage">
        <div className="ov2381-s ov2381-s0">
          <svg viewBox="0 0 340 170" className="ov2381-svg" role="presentation"><rect x="110" y="50" width="54" height="40" rx="6" className="ov2381-b"/><text x="137.0" y="75.0" className="ov2381-t">a</text><rect x="170" y="50" width="54" height="40" rx="6" className="ov2381-b"/><text x="197.0" y="75.0" className="ov2381-t">b</text><rect x="230" y="50" width="54" height="40" rx="6" className="ov2381-b"/><text x="257.0" y="75.0" className="ov2381-t">c</text></svg>
          <div className="ov2381-cap">Letters abc and shifts [0,1] +1 and [1,2] -1</div>
        </div>
        <div className="ov2381-s ov2381-s1">
          <svg viewBox="0 0 340 170" className="ov2381-svg" role="presentation"><rect x="110" y="50" width="54" height="40" rx="6" className="ov2381-h"/><text x="137.0" y="75.0" className="ov2381-t">+1</text><text x="137.0" y="106" className="ov2381-d">0</text><rect x="170" y="50" width="54" height="40" rx="6" className="ov2381-b"/><text x="197.0" y="75.0" className="ov2381-t">0</text><text x="197.0" y="106" className="ov2381-d">1</text><rect x="230" y="50" width="54" height="40" rx="6" className="ov2381-h"/><text x="257.0" y="75.0" className="ov2381-t">-1</text><text x="257.0" y="106" className="ov2381-d">2</text></svg>
          <div className="ov2381-cap">Difference array: +1 at 0, end marker, -1 at 1 and at 3</div>
        </div>
        <div className="ov2381-s ov2381-s2">
          <svg viewBox="0 0 340 170" className="ov2381-svg" role="presentation"><rect x="110" y="50" width="54" height="40" rx="6" className="ov2381-h"/><text x="137.0" y="75.0" className="ov2381-t">b</text><rect x="170" y="50" width="54" height="40" rx="6" className="ov2381-h"/><text x="197.0" y="75.0" className="ov2381-t">b</text><rect x="230" y="50" width="54" height="40" rx="6" className="ov2381-b"/><text x="257.0" y="75.0" className="ov2381-t">a</text><text x="170" y="140" className="ov2381-d">shifted by running sum</text></svg>
          <div className="ov2381-cap">Running sum gives shifts 1, 0, -1: letters become b, b, b</div>
        </div>
      </div>
      <div className="ov2381-goal">Goal: record each range shift at its two endpoints in a difference array, then move every letter by the running net shift</div>
    </div>
  )
}
