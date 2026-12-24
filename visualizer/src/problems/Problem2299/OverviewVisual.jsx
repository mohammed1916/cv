const css = `
.ov2299{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2299-title{font-size:0.9rem;color:var(--text-dim)}
.ov2299-stage{display:grid}
.ov2299-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2299-svg{width:100%;height:auto;max-height:190px}
.ov2299-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2299-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2299-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2299-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2299-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2299-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2299-f{fill:var(--primary)}
.ov2299-p{transform-box:fill-box;transform-origin:center;animation:ov2299-pulse 1.6s ease-in-out infinite}
.ov2299-m{animation:ov2299-mv 2s ease-in-out infinite}
.ov2299-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2299-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2299-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2299-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2299-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2299-s0{animation-name:ov2299-k0}
@keyframes ov2299-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2299-s1{animation-name:ov2299-k1}
@keyframes ov2299-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2299-s2{animation-name:ov2299-k2}
@keyframes ov2299-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2299-s3{animation-name:ov2299-k3}
@media (prefers-reduced-motion: reduce){.ov2299-s{animation:none!important;opacity:0}.ov2299-s3{animation:none!important;opacity:1}.ov2299-m,.ov2299-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2299" role="img" aria-label="Strong Password Checker II: a password passes only when every rule holds: length, four character classes and no repeated neighbour">
      <style>{css}</style>
      <div className="ov2299-title">Strong Password Checker II</div>
      <div className="ov2299-stage">
        <div className="ov2299-s ov2299-s0">
          <svg viewBox="0 0 340 170" className="ov2299-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="37.0" y="75.0" className="ov2299-t">A</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="77.0" y="75.0" className="ov2299-t">b</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="117.0" y="75.0" className="ov2299-t">1</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="157.0" y="75.0" className="ov2299-t">!</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="197.0" y="75.0" className="ov2299-t">c</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="237.0" y="75.0" className="ov2299-t">d</text><rect x="260" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="277.0" y="75.0" className="ov2299-t">E</text><rect x="300" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="317.0" y="75.0" className="ov2299-t">F</text></svg>
          <div className="ov2299-cap">Candidate password: Ab1!cdEF (length 8)</div>
        </div>
        <div className="ov2299-s ov2299-s1">
          <svg viewBox="0 0 340 170" className="ov2299-svg" role="presentation"><text x="170" y="60" className="ov2299-t">lower yes  upper yes</text><text x="170" y="84" className="ov2299-t">digit yes  special yes</text><text x="170" y="120" className="ov2299-d">all four classes present</text></svg>
          <div className="ov2299-cap">Character classes: lowercase, uppercase, digit and special each need one hit</div>
        </div>
        <div className="ov2299-s ov2299-s2">
          <svg viewBox="0 0 340 170" className="ov2299-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="37.0" y="75.0" className="ov2299-t">A</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="77.0" y="75.0" className="ov2299-t">b</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="117.0" y="75.0" className="ov2299-t">1</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="157.0" y="75.0" className="ov2299-t">!</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="197.0" y="75.0" className="ov2299-t">c</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="237.0" y="75.0" className="ov2299-t">d</text><rect x="260" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="277.0" y="75.0" className="ov2299-t">E</text><rect x="300" y="50" width="34" height="40" rx="6" className="ov2299-b"/><text x="317.0" y="75.0" className="ov2299-t">F</text><text x="170" y="120" className="ov2299-d">no two neighbours are the same</text></svg>
          <div className="ov2299-cap">Adjacent characters are compared pairwise; none are equal</div>
        </div>
        <div className="ov2299-s ov2299-s3">
          <svg viewBox="0 0 340 170" className="ov2299-svg" role="presentation"><text x="170" y="110" className="ov2299-t">strong</text><rect x="150" y="120" width="54" height="40" rx="6" className="ov2299-h"/><text x="177.0" y="145.0" className="ov2299-t">ok</text></svg>
          <div className="ov2299-cap">Every rule holds, so the password is strong</div>
        </div>
      </div>
      <div className="ov2299-goal">Goal: a password passes only when every rule holds: length, four character classes and no repeated neighbour</div>
    </div>
  )
}
