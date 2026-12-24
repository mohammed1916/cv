const css = `
.ov2450{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2450-title{font-size:0.9rem;color:var(--text-dim)}
.ov2450-stage{display:grid}
.ov2450-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2450-svg{width:100%;height:auto;max-height:190px}
.ov2450-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2450-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2450-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2450-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2450-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2450-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2450-f{fill:var(--primary)}
.ov2450-p{transform-box:fill-box;transform-origin:center;animation:ov2450-pulse 1.6s ease-in-out infinite}
.ov2450-m{animation:ov2450-mv 2s ease-in-out infinite}
.ov2450-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2450-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2450-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2450-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2450-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2450-s0{animation-name:ov2450-k0}
@keyframes ov2450-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2450-s1{animation-name:ov2450-k1}
@keyframes ov2450-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2450-s2{animation-name:ov2450-k2}
@media (prefers-reduced-motion: reduce){.ov2450-s{animation:none!important;opacity:0}.ov2450-s2{animation:none!important;opacity:1}.ov2450-m,.ov2450-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2450" role="img" aria-label="Number of Distinct Binary Strings After Applying Operations: each length-k window flip is an independent choice; the reachable strings are 2 raised to the number of window starts">
      <style>{css}</style>
      <div className="ov2450-title">Number of Distinct Binary Strings After Applying Operations</div>
      <div className="ov2450-stage">
        <div className="ov2450-s ov2450-s0">
          <svg viewBox="0 0 340 170" className="ov2450-svg" role="presentation"><rect x="40" y="50" width="42" height="40" rx="6" className="ov2450-b"/><text x="61.0" y="75.0" className="ov2450-t">1</text><rect x="88" y="50" width="42" height="40" rx="6" className="ov2450-b"/><text x="109.0" y="75.0" className="ov2450-t">0</text><rect x="136" y="50" width="42" height="40" rx="6" className="ov2450-b"/><text x="157.0" y="75.0" className="ov2450-t">0</text><rect x="184" y="50" width="42" height="40" rx="6" className="ov2450-b"/><text x="205.0" y="75.0" className="ov2450-t">1</text><rect x="232" y="50" width="42" height="40" rx="6" className="ov2450-b"/><text x="253.0" y="75.0" className="ov2450-t">0</text></svg>
          <div className="ov2450-cap">String of length 5 with window length k = 3: 3 window starts</div>
        </div>
        <div className="ov2450-s ov2450-s1">
          <svg viewBox="0 0 340 170" className="ov2450-svg" role="presentation"><rect x="40" y="50" width="42" height="40" rx="6" className="ov2450-h"/><text x="61.0" y="75.0" className="ov2450-t">1</text><rect x="88" y="50" width="42" height="40" rx="6" className="ov2450-h"/><text x="109.0" y="75.0" className="ov2450-t">0</text><rect x="136" y="50" width="42" height="40" rx="6" className="ov2450-h"/><text x="157.0" y="75.0" className="ov2450-t">0</text><rect x="184" y="50" width="42" height="40" rx="6" className="ov2450-b"/><text x="205.0" y="75.0" className="ov2450-t">1</text><rect x="232" y="50" width="42" height="40" rx="6" className="ov2450-b"/><text x="253.0" y="75.0" className="ov2450-t">0</text><text x="170" y="140" className="ov2450-d">choice per window start</text></svg>
          <div className="ov2450-cap">Window at start 0 can flip or not: 2 choices</div>
        </div>
        <div className="ov2450-s ov2450-s2">
          <svg viewBox="0 0 340 170" className="ov2450-svg" role="presentation"><text x="170" y="160" className="ov2450-t">answer 8</text></svg>
          <div className="ov2450-cap">Each start doubles the count: 2 to the power 3 = 8 strings</div>
        </div>
      </div>
      <div className="ov2450-goal">Goal: each length-k window flip is an independent choice; the reachable strings are 2 raised to the number of window starts</div>
    </div>
  )
}
