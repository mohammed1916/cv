const css = `
.ov2332{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2332-title{font-size:0.9rem;color:var(--text-dim)}
.ov2332-stage{display:grid}
.ov2332-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2332-svg{width:100%;height:auto;max-height:190px}
.ov2332-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2332-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2332-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2332-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2332-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2332-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2332-f{fill:var(--primary)}
.ov2332-p{transform-box:fill-box;transform-origin:center;animation:ov2332-pulse 1.6s ease-in-out infinite}
.ov2332-m{animation:ov2332-mv 2s ease-in-out infinite}
.ov2332-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2332-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2332-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2332-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2332-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2332-s0{animation-name:ov2332-k0}
@keyframes ov2332-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2332-s1{animation-name:ov2332-k1}
@keyframes ov2332-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2332-s2{animation-name:ov2332-k2}
@media (prefers-reduced-motion: reduce){.ov2332-s{animation:none!important;opacity:0}.ov2332-s2{animation:none!important;opacity:1}.ov2332-m,.ov2332-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2332" role="img" aria-label="The Latest Time to Catch a Bus: board passengers in arrival order; then find the latest free moment on the last bus that no passenger has taken">
      <style>{css}</style>
      <div className="ov2332-title">The Latest Time to Catch a Bus</div>
      <div className="ov2332-stage">
        <div className="ov2332-s ov2332-s0">
          <svg viewBox="0 0 340 170" className="ov2332-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2332-b"/><text x="147.0" y="75.0" className="ov2332-t">bus 10</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2332-b"/><text x="247.0" y="75.0" className="ov2332-t">bus 20</text><text x="170" y="130" className="ov2332-d">passengers 5, 6, 15</text></svg>
          <div className="ov2332-cap">Buses leave at 10, 20; capacity 2; passengers arrive at 5, 6, 15</div>
        </div>
        <div className="ov2332-s ov2332-s1">
          <svg viewBox="0 0 340 170" className="ov2332-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2332-h"/><text x="147.0" y="75.0" className="ov2332-t">10: 5,6</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2332-h"/><text x="247.0" y="75.0" className="ov2332-t">20: 15</text></svg>
          <div className="ov2332-cap">Board greedily: bus 10 takes 5 and 6; bus 20 takes 15</div>
        </div>
        <div className="ov2332-s ov2332-s2">
          <svg viewBox="0 0 340 170" className="ov2332-svg" role="presentation"><rect x="100" y="50" width="124" height="40" rx="6" className="ov2332-a"/><text x="162.0" y="75.0" className="ov2332-t">20: 15, 19</text><text x="170" y="130" className="ov2332-t">answer 19</text></svg>
          <div className="ov2332-cap">Latest free time on bus 20 is one minute before it leaves and not taken: 19</div>
        </div>
      </div>
      <div className="ov2332-goal">Goal: board passengers in arrival order; then find the latest free moment on the last bus that no passenger has taken</div>
    </div>
  )
}
