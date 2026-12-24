const css = `
.ov2414{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2414-title{font-size:0.9rem;color:var(--text-dim)}
.ov2414-stage{display:grid}
.ov2414-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2414-svg{width:100%;height:auto;max-height:190px}
.ov2414-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2414-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2414-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2414-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2414-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2414-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2414-f{fill:var(--primary)}
.ov2414-p{transform-box:fill-box;transform-origin:center;animation:ov2414-pulse 1.6s ease-in-out infinite}
.ov2414-m{animation:ov2414-mv 2s ease-in-out infinite}
.ov2414-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2414-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2414-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2414-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2414-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2414-s0{animation-name:ov2414-k0}
@keyframes ov2414-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2414-s1{animation-name:ov2414-k1}
@keyframes ov2414-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2414-s2{animation-name:ov2414-k2}
@media (prefers-reduced-motion: reduce){.ov2414-s{animation:none!important;opacity:0}.ov2414-s2{animation:none!important;opacity:1}.ov2414-m,.ov2414-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2414" role="img" aria-label="Length of the Longest Alphabetical Continuous Substring: find the longest substring whose letters advance one step at a time through the alphabet">
      <style>{css}</style>
      <div className="ov2414-title">Length of the Longest Alphabetical Continuous Substring</div>
      <div className="ov2414-stage">
        <div className="ov2414-s ov2414-s0">
          <svg viewBox="0 0 340 170" className="ov2414-svg" role="presentation"><rect x="10" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="22.0" y="75.0" className="ov2414-t">a</text><rect x="40" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="52.0" y="75.0" className="ov2414-t">b</text><rect x="70" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="82.0" y="75.0" className="ov2414-t">c</text><rect x="100" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="112.0" y="75.0" className="ov2414-t">d</text><rect x="130" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="142.0" y="75.0" className="ov2414-t">e</text><rect x="160" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="172.0" y="75.0" className="ov2414-t">q</text><rect x="190" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="202.0" y="75.0" className="ov2414-t">w</text><rect x="220" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="232.0" y="75.0" className="ov2414-t">x</text><rect x="250" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="262.0" y="75.0" className="ov2414-t">y</text><rect x="280" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="292.0" y="75.0" className="ov2414-t">a</text><rect x="310" y="50" width="24" height="40" rx="6" className="ov2414-b"/><text x="322.0" y="75.0" className="ov2414-t">b</text></svg>
          <div className="ov2414-cap">String abcdeqwxyab: scan letters</div>
        </div>
        <div className="ov2414-s ov2414-s1">
          <svg viewBox="0 0 340 170" className="ov2414-svg" role="presentation"><rect x="10" y="50" width="24" height="40" rx="6" className="ov2414-h"/><text x="22.0" y="75.0" className="ov2414-t">a</text><rect x="40" y="50" width="24" height="40" rx="6" className="ov2414-h"/><text x="52.0" y="75.0" className="ov2414-t">b</text><rect x="70" y="50" width="24" height="40" rx="6" className="ov2414-h"/><text x="82.0" y="75.0" className="ov2414-t">c</text><rect x="100" y="50" width="24" height="40" rx="6" className="ov2414-h"/><text x="112.0" y="75.0" className="ov2414-t">d</text><rect x="130" y="50" width="24" height="40" rx="6" className="ov2414-h"/><text x="142.0" y="75.0" className="ov2414-t">e</text><text x="170" y="130" className="ov2414-d">run of 5</text></svg>
          <div className="ov2414-cap">Run abcde advances one letter at each step: length 5</div>
        </div>
        <div className="ov2414-s ov2414-s2">
          <svg viewBox="0 0 340 170" className="ov2414-svg" role="presentation"><rect x="10" y="50" width="24" height="40" rx="6" className="ov2414-a"/><text x="22.0" y="75.0" className="ov2414-t">a</text><rect x="40" y="50" width="24" height="40" rx="6" className="ov2414-a"/><text x="52.0" y="75.0" className="ov2414-t">b</text><rect x="70" y="50" width="24" height="40" rx="6" className="ov2414-a"/><text x="82.0" y="75.0" className="ov2414-t">c</text><rect x="100" y="50" width="24" height="40" rx="6" className="ov2414-a"/><text x="112.0" y="75.0" className="ov2414-t">d</text><rect x="130" y="50" width="24" height="40" rx="6" className="ov2414-a"/><text x="142.0" y="75.0" className="ov2414-t">e</text><text x="170" y="160" className="ov2414-t">answer 5</text></svg>
          <div className="ov2414-cap">Run wxy is 3 letters, so the longest is 5</div>
        </div>
      </div>
      <div className="ov2414-goal">Goal: find the longest substring whose letters advance one step at a time through the alphabet</div>
    </div>
  )
}
