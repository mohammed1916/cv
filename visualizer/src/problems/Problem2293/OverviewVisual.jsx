const css = `
.ov2293{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2293-title{font-size:0.9rem;color:var(--text-dim)}
.ov2293-stage{display:grid}
.ov2293-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2293-svg{width:100%;height:auto;max-height:190px}
.ov2293-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2293-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2293-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2293-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2293-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2293-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2293-f{fill:var(--primary)}
.ov2293-p{transform-box:fill-box;transform-origin:center;animation:ov2293-pulse 1.6s ease-in-out infinite}
.ov2293-m{animation:ov2293-mv 2s ease-in-out infinite}
.ov2293-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2293-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2293-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2293-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2293-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2293-s0{animation-name:ov2293-k0}
@keyframes ov2293-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2293-s1{animation-name:ov2293-k1}
@keyframes ov2293-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2293-s2{animation-name:ov2293-k2}
@keyframes ov2293-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2293-s3{animation-name:ov2293-k3}
@media (prefers-reduced-motion: reduce){.ov2293-s{animation:none!important;opacity:0}.ov2293-s3{animation:none!important;opacity:1}.ov2293-m,.ov2293-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2293" role="img" aria-label="Min Max Game: repeatedly take the minimum of one adjacent pair and the maximum of the next, halving the array until one value is left">
      <style>{css}</style>
      <div className="ov2293-title">Min Max Game</div>
      <div className="ov2293-stage">
        <div className="ov2293-s ov2293-s0">
          <svg viewBox="0 0 340 170" className="ov2293-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2293-b"/><text x="37.0" y="75.0" className="ov2293-t">1</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2293-b"/><text x="77.0" y="75.0" className="ov2293-t">3</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2293-b"/><text x="117.0" y="75.0" className="ov2293-t">5</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2293-b"/><text x="157.0" y="75.0" className="ov2293-t">2</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2293-b"/><text x="197.0" y="75.0" className="ov2293-t">4</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2293-b"/><text x="237.0" y="75.0" className="ov2293-t">8</text><rect x="260" y="50" width="34" height="40" rx="6" className="ov2293-b"/><text x="277.0" y="75.0" className="ov2293-t">2</text><rect x="300" y="50" width="34" height="40" rx="6" className="ov2293-b"/><text x="317.0" y="75.0" className="ov2293-t">2</text></svg>
          <div className="ov2293-cap">Start: 1 3 5 2 4 8 2 2 (pairs of neighbours)</div>
        </div>
        <div className="ov2293-s ov2293-s1">
          <svg viewBox="0 0 340 170" className="ov2293-svg" role="presentation"><rect x="60" y="50" width="38" height="40" rx="6" className="ov2293-h"/><text x="79.0" y="75.0" className="ov2293-t">1</text><rect x="104" y="50" width="38" height="40" rx="6" className="ov2293-h"/><text x="123.0" y="75.0" className="ov2293-t">5</text><rect x="148" y="50" width="38" height="40" rx="6" className="ov2293-h"/><text x="167.0" y="75.0" className="ov2293-t">4</text><rect x="192" y="50" width="38" height="40" rx="6" className="ov2293-h"/><text x="211.0" y="75.0" className="ov2293-t">2</text></svg>
          <div className="ov2293-cap">Pair 1: min(1,3)=1, pair 2: max(5,2)=5, pair 3: min(4,8)=4, pair 4: max(2,2)=2</div>
        </div>
        <div className="ov2293-s ov2293-s2">
          <svg viewBox="0 0 340 170" className="ov2293-svg" role="presentation"><rect x="100" y="50" width="38" height="40" rx="6" className="ov2293-h"/><text x="119.0" y="75.0" className="ov2293-t">1</text><rect x="144" y="50" width="38" height="40" rx="6" className="ov2293-h"/><text x="163.0" y="75.0" className="ov2293-t">4</text></svg>
          <div className="ov2293-cap">Repeat: min(1,5)=1, then max(4,2)=4</div>
        </div>
        <div className="ov2293-s ov2293-s3">
          <svg viewBox="0 0 340 170" className="ov2293-svg" role="presentation"><rect x="150" y="50" width="38" height="40" rx="6" className="ov2293-h"/><text x="169.0" y="75.0" className="ov2293-t">1</text></svg>
          <div className="ov2293-cap">Last step: min(1,4)=1, one value left, so the answer is 1</div>
        </div>
      </div>
      <div className="ov2293-goal">Goal: repeatedly take the minimum of one adjacent pair and the maximum of the next, halving the array until one value is left</div>
    </div>
  )
}
