const css = `
.ov2453{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2453-title{font-size:0.9rem;color:var(--text-dim)}
.ov2453-stage{display:grid}
.ov2453-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2453-svg{width:100%;height:auto;max-height:190px}
.ov2453-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2453-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2453-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2453-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2453-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2453-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2453-f{fill:var(--primary)}
.ov2453-p{transform-box:fill-box;transform-origin:center;animation:ov2453-pulse 1.6s ease-in-out infinite}
.ov2453-m{animation:ov2453-mv 2s ease-in-out infinite}
.ov2453-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2453-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2453-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2453-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2453-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2453-s0{animation-name:ov2453-k0}
@keyframes ov2453-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2453-s1{animation-name:ov2453-k1}
@keyframes ov2453-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2453-s2{animation-name:ov2453-k2}
@media (prefers-reduced-motion: reduce){.ov2453-s{animation:none!important;opacity:0}.ov2453-s2{animation:none!important;opacity:1}.ov2453-m,.ov2453-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2453" role="img" aria-label="Destroy Sequential Targets: group targets by their remainder modulo space, pick the largest group, and return its smallest member">
      <style>{css}</style>
      <div className="ov2453-title">Destroy Sequential Targets</div>
      <div className="ov2453-stage">
        <div className="ov2453-s ov2453-s0">
          <svg viewBox="0 0 340 170" className="ov2453-svg" role="presentation"><rect x="30" y="50" width="70" height="40" rx="6" className="ov2453-b"/><text x="65.0" y="75.0" className="ov2453-t">3 r3</text><rect x="106" y="50" width="70" height="40" rx="6" className="ov2453-b"/><text x="141.0" y="75.0" className="ov2453-t">7 r3</text><rect x="182" y="50" width="70" height="40" rx="6" className="ov2453-b"/><text x="217.0" y="75.0" className="ov2453-t">8 r0</text><rect x="258" y="50" width="70" height="40" rx="6" className="ov2453-b"/><text x="293.0" y="75.0" className="ov2453-t">11 r3</text></svg>
          <div className="ov2453-cap">Targets 3 7 8 11 with space 4: remainders 3 3 0 3</div>
        </div>
        <div className="ov2453-s ov2453-s1">
          <svg viewBox="0 0 340 170" className="ov2453-svg" role="presentation"><rect x="90" y="50" width="154" height="40" rx="6" className="ov2453-h"/><text x="167.0" y="75.0" className="ov2453-t">r3: 3, 7, 11</text></svg>
          <div className="ov2453-cap">Group by remainder: remainder 3 has three targets</div>
        </div>
        <div className="ov2453-s ov2453-s2">
          <svg viewBox="0 0 340 170" className="ov2453-svg" role="presentation"><rect x="130" y="110" width="84" height="40" rx="6" className="ov2453-a"/><text x="172.0" y="135.0" className="ov2453-t">answer 3</text><text x="170" y="160" className="ov2453-t">destroy first target 3</text></svg>
          <div className="ov2453-cap">Largest group is remainder 3; its smallest member is 3</div>
        </div>
      </div>
      <div className="ov2453-goal">Goal: group targets by their remainder modulo space, pick the largest group, and return its smallest member</div>
    </div>
  )
}
