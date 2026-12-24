const css = `
.ov2376{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2376-title{font-size:0.9rem;color:var(--text-dim)}
.ov2376-stage{display:grid}
.ov2376-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2376-svg{width:100%;height:auto;max-height:190px}
.ov2376-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2376-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2376-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2376-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2376-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2376-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2376-f{fill:var(--primary)}
.ov2376-p{transform-box:fill-box;transform-origin:center;animation:ov2376-pulse 1.6s ease-in-out infinite}
.ov2376-m{animation:ov2376-mv 2s ease-in-out infinite}
.ov2376-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2376-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2376-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2376-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2376-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2376-s0{animation-name:ov2376-k0}
@keyframes ov2376-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2376-s1{animation-name:ov2376-k1}
@keyframes ov2376-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2376-s2{animation-name:ov2376-k2}
@media (prefers-reduced-motion: reduce){.ov2376-s{animation:none!important;opacity:0}.ov2376-s2{animation:none!important;opacity:1}.ov2376-m,.ov2376-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2376" role="img" aria-label="Count Special Integers: count integers up to n with all distinct digits by walking n once and multiplying out the free positions">
      <style>{css}</style>
      <div className="ov2376-title">Count Special Integers</div>
      <div className="ov2376-stage">
        <div className="ov2376-s ov2376-s0">
          <svg viewBox="0 0 340 170" className="ov2376-svg" role="presentation"><rect x="130" y="50" width="54" height="40" rx="6" className="ov2376-b"/><text x="157.0" y="75.0" className="ov2376-t">2</text><rect x="190" y="50" width="54" height="40" rx="6" className="ov2376-b"/><text x="217.0" y="75.0" className="ov2376-t">5</text></svg>
          <div className="ov2376-cap">n = 25: count numbers with distinct digits up to 25</div>
        </div>
        <div className="ov2376-s ov2376-s1">
          <svg viewBox="0 0 340 170" className="ov2376-svg" role="presentation"><rect x="60" y="50" width="74" height="40" rx="6" className="ov2376-b"/><text x="97.0" y="75.0" className="ov2376-t">1-9</text><rect x="140" y="50" width="74" height="40" rx="6" className="ov2376-h"/><text x="177.0" y="75.0" className="ov2376-t">10-19</text><rect x="220" y="50" width="74" height="40" rx="6" className="ov2376-h"/><text x="257.0" y="75.0" className="ov2376-t">20-25</text><text x="170" y="140" className="ov2376-d">counted by digit positions</text></svg>
          <div className="ov2376-cap">One-digit numbers 1 to 9 all qualify; two-digit ones below 25 start with 1 or 2</div>
        </div>
        <div className="ov2376-s ov2376-s2">
          <svg viewBox="0 0 340 170" className="ov2376-svg" role="presentation"><text x="170" y="100" className="ov2376-t">answer 19</text></svg>
          <div className="ov2376-cap">Walk digits of n: free choices multiply, the answer is 19</div>
        </div>
      </div>
      <div className="ov2376-goal">Goal: count integers up to n with all distinct digits by walking n once and multiplying out the free positions</div>
    </div>
  )
}
