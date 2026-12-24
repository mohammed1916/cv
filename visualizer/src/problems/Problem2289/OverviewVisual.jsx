const css = `
.ov2289{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2289-title{font-size:0.9rem;color:var(--text-dim)}
.ov2289-stage{display:grid}
.ov2289-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2289-svg{width:100%;height:auto;max-height:190px}
.ov2289-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2289-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2289-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2289-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2289-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2289-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2289-f{fill:var(--primary)}
.ov2289-p{transform-box:fill-box;transform-origin:center;animation:ov2289-pulse 1.6s ease-in-out infinite}
.ov2289-m{animation:ov2289-mv 2s ease-in-out infinite}
.ov2289-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2289-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2289-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2289-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2289-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2289-s0{animation-name:ov2289-k0}
@keyframes ov2289-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2289-s1{animation-name:ov2289-k1}
@keyframes ov2289-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2289-s2{animation-name:ov2289-k2}
@keyframes ov2289-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2289-s3{animation-name:ov2289-k3}
@media (prefers-reduced-motion: reduce){.ov2289-s{animation:none!important;opacity:0}.ov2289-s3{animation:none!important;opacity:1}.ov2289-m,.ov2289-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2289" role="img" aria-label="Steps to Make Array Non-decreasing: a value is deleted in a round when it is smaller than the value before it; count the rounds until nothing is deleted">
      <style>{css}</style>
      <div className="ov2289-title">Steps to Make Array Non-decreasing</div>
      <div className="ov2289-stage">
        <div className="ov2289-s ov2289-s0">
          <svg viewBox="0 0 340 170" className="ov2289-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="39.0" y="75.0" className="ov2289-t">5</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="83.0" y="75.0" className="ov2289-t">3</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="127.0" y="75.0" className="ov2289-t">4</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="171.0" y="75.0" className="ov2289-t">2</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="215.0" y="75.0" className="ov2289-t">6</text></svg>
          <div className="ov2289-cap">Start: 5 3 4 2 6</div>
        </div>
        <div className="ov2289-s ov2289-s1">
          <svg viewBox="0 0 340 170" className="ov2289-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="39.0" y="75.0" className="ov2289-t">5</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2289-h"/><text x="83.0" y="75.0" className="ov2289-t">3</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="127.0" y="75.0" className="ov2289-t">4</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2289-h"/><text x="171.0" y="75.0" className="ov2289-t">2</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="215.0" y="75.0" className="ov2289-t">6</text></svg>
          <div className="ov2289-cap">Round 1: 3 is below 5 and 2 is below 4, so both are marked</div>
        </div>
        <div className="ov2289-s ov2289-s2">
          <svg viewBox="0 0 340 170" className="ov2289-svg" role="presentation"><rect x="60" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="79.0" y="75.0" className="ov2289-t">5</text><rect x="104" y="50" width="38" height="40" rx="6" className="ov2289-h"/><text x="123.0" y="75.0" className="ov2289-t">4</text><rect x="148" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="167.0" y="75.0" className="ov2289-t">6</text></svg>
          <div className="ov2289-cap">After round 1 the array is 5 4 6; 4 is below 5 so it goes in round 2</div>
        </div>
        <div className="ov2289-s ov2289-s3">
          <svg viewBox="0 0 340 170" className="ov2289-svg" role="presentation"><rect x="90" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="109.0" y="75.0" className="ov2289-t">5</text><rect x="134" y="50" width="38" height="40" rx="6" className="ov2289-b"/><text x="153.0" y="75.0" className="ov2289-t">6</text></svg>
          <div className="ov2289-cap">Round 2 leaves 5 6, nothing else falls, so the answer is 2 rounds</div>
        </div>
      </div>
      <div className="ov2289-goal">Goal: a value is deleted in a round when it is smaller than the value before it; count the rounds until nothing is deleted</div>
    </div>
  )
}
