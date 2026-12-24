const css = `
.ov2423{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2423-title{font-size:0.9rem;color:var(--text-dim)}
.ov2423-stage{display:grid}
.ov2423-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2423-svg{width:100%;height:auto;max-height:190px}
.ov2423-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2423-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2423-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2423-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2423-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2423-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2423-f{fill:var(--primary)}
.ov2423-p{transform-box:fill-box;transform-origin:center;animation:ov2423-pulse 1.6s ease-in-out infinite}
.ov2423-m{animation:ov2423-mv 2s ease-in-out infinite}
.ov2423-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2423-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2423-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2423-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2423-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2423-s0{animation-name:ov2423-k0}
@keyframes ov2423-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2423-s1{animation-name:ov2423-k1}
@keyframes ov2423-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2423-s2{animation-name:ov2423-k2}
@media (prefers-reduced-motion: reduce){.ov2423-s{animation:none!important;opacity:0}.ov2423-s2{animation:none!important;opacity:1}.ov2423-m,.ov2423-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2423" role="img" aria-label="Remove Letter To Equalize Frequency: count the letters, then try removing one copy of each letter and check whether the remaining counts match">
      <style>{css}</style>
      <div className="ov2423-title">Remove Letter To Equalize Frequency</div>
      <div className="ov2423-stage">
        <div className="ov2423-s ov2423-s0">
          <svg viewBox="0 0 340 170" className="ov2423-svg" role="presentation"><rect x="90" y="50" width="64" height="40" rx="6" className="ov2423-b"/><text x="122.0" y="75.0" className="ov2423-t">a 1</text><rect x="160" y="50" width="64" height="40" rx="6" className="ov2423-b"/><text x="192.0" y="75.0" className="ov2423-t">b 1</text><rect x="230" y="50" width="64" height="40" rx="6" className="ov2423-b"/><text x="262.0" y="75.0" className="ov2423-t">c 2</text></svg>
          <div className="ov2423-cap">Word abcc: counts a 1, b 1, c 2</div>
        </div>
        <div className="ov2423-s ov2423-s1">
          <svg viewBox="0 0 340 170" className="ov2423-svg" role="presentation"><rect x="90" y="50" width="64" height="40" rx="6" className="ov2423-b"/><text x="122.0" y="75.0" className="ov2423-t">a 1</text><rect x="160" y="50" width="64" height="40" rx="6" className="ov2423-b"/><text x="192.0" y="75.0" className="ov2423-t">b 1</text><rect x="230" y="50" width="64" height="40" rx="6" className="ov2423-h"/><text x="262.0" y="75.0" className="ov2423-t">c 1</text><text x="170" y="140" className="ov2423-d">remove one c</text></svg>
          <div className="ov2423-cap">Remove one c: counts a 1, b 1, c 1, all equal</div>
        </div>
        <div className="ov2423-s ov2423-s2">
          <svg viewBox="0 0 340 170" className="ov2423-svg" role="presentation"><rect x="90" y="100" width="64" height="40" rx="6" className="ov2423-a"/><text x="122.0" y="125.0" className="ov2423-t">a 1</text><rect x="160" y="100" width="64" height="40" rx="6" className="ov2423-a"/><text x="192.0" y="125.0" className="ov2423-t">b 1</text><rect x="230" y="100" width="64" height="40" rx="6" className="ov2423-a"/><text x="262.0" y="125.0" className="ov2423-t">c 1</text><text x="170" y="160" className="ov2423-t">answer true</text></svg>
          <div className="ov2423-cap">All remaining counts match, so the answer is true</div>
        </div>
      </div>
      <div className="ov2423-goal">Goal: count the letters, then try removing one copy of each letter and check whether the remaining counts match</div>
    </div>
  )
}
