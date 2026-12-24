const css = `
.ov2433{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2433-title{font-size:0.9rem;color:var(--text-dim)}
.ov2433-stage{display:grid}
.ov2433-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2433-svg{width:100%;height:auto;max-height:190px}
.ov2433-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2433-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2433-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2433-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2433-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2433-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2433-f{fill:var(--primary)}
.ov2433-p{transform-box:fill-box;transform-origin:center;animation:ov2433-pulse 1.6s ease-in-out infinite}
.ov2433-m{animation:ov2433-mv 2s ease-in-out infinite}
.ov2433-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2433-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2433-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2433-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2433-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2433-s0{animation-name:ov2433-k0}
@keyframes ov2433-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2433-s1{animation-name:ov2433-k1}
@keyframes ov2433-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2433-s2{animation-name:ov2433-k2}
@media (prefers-reduced-motion: reduce){.ov2433-s{animation:none!important;opacity:0}.ov2433-s2{animation:none!important;opacity:1}.ov2433-m,.ov2433-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2433" role="img" aria-label="Find The Original Array of Prefix Xor: xor is its own inverse, so each original value is the xor of two neighbouring prefix values">
      <style>{css}</style>
      <div className="ov2433-title">Find The Original Array of Prefix Xor</div>
      <div className="ov2433-stage">
        <div className="ov2433-s ov2433-s0">
          <svg viewBox="0 0 340 170" className="ov2433-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2433-b"/><text x="127.0" y="75.0" className="ov2433-t">5</text><text x="127.0" y="106" className="ov2433-d">p0</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2433-b"/><text x="187.0" y="75.0" className="ov2433-t">2</text><text x="187.0" y="106" className="ov2433-d">p1</text><rect x="220" y="50" width="54" height="40" rx="6" className="ov2433-b"/><text x="247.0" y="75.0" className="ov2433-t">7</text><text x="247.0" y="106" className="ov2433-d">p2</text></svg>
          <div className="ov2433-cap">Prefix xor values 5 2 7</div>
        </div>
        <div className="ov2433-s ov2433-s1">
          <svg viewBox="0 0 340 170" className="ov2433-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2433-h"/><text x="127.0" y="75.0" className="ov2433-t">5</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2433-h"/><text x="187.0" y="75.0" className="ov2433-t">7</text><text x="170" y="140" className="ov2433-d">xor cancels the prefix</text></svg>
          <div className="ov2433-cap">Original first value is p0 = 5; second is p0 xor p1 = 5 xor 2 = 7</div>
        </div>
        <div className="ov2433-s ov2433-s2">
          <svg viewBox="0 0 340 170" className="ov2433-svg" role="presentation"><rect x="80" y="100" width="54" height="40" rx="6" className="ov2433-a"/><text x="107.0" y="125.0" className="ov2433-t">5</text><rect x="140" y="100" width="54" height="40" rx="6" className="ov2433-a"/><text x="167.0" y="125.0" className="ov2433-t">7</text><rect x="200" y="100" width="54" height="40" rx="6" className="ov2433-a"/><text x="227.0" y="125.0" className="ov2433-t">5</text><text x="170" y="160" className="ov2433-t">answer 5 7 5</text></svg>
          <div className="ov2433-cap">Third value: p1 xor p2 = 2 xor 7 = 5; answer 5, 7, 5</div>
        </div>
      </div>
      <div className="ov2433-goal">Goal: xor is its own inverse, so each original value is the xor of two neighbouring prefix values</div>
    </div>
  )
}
