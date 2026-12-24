const css = `
.ov2310{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2310-title{font-size:0.9rem;color:var(--text-dim)}
.ov2310-stage{display:grid}
.ov2310-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2310-svg{width:100%;height:auto;max-height:190px}
.ov2310-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2310-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2310-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2310-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2310-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2310-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2310-f{fill:var(--primary)}
.ov2310-p{transform-box:fill-box;transform-origin:center;animation:ov2310-pulse 1.6s ease-in-out infinite}
.ov2310-m{animation:ov2310-mv 2s ease-in-out infinite}
.ov2310-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2310-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2310-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2310-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2310-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2310-s0{animation-name:ov2310-k0}
@keyframes ov2310-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2310-s1{animation-name:ov2310-k1}
@keyframes ov2310-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2310-s2{animation-name:ov2310-k2}
@media (prefers-reduced-motion: reduce){.ov2310-s{animation:none!important;opacity:0}.ov2310-s2{animation:none!important;opacity:1}.ov2310-m,.ov2310-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2310" role="img" aria-label="Sum of Numbers With Units Digit K: count how many numbers end in k so their total's last digit matches the target; the units digit repeats every ten counts">
      <style>{css}</style>
      <div className="ov2310-title">Sum of Numbers With Units Digit K</div>
      <div className="ov2310-stage">
        <div className="ov2310-s ov2310-s0">
          <svg viewBox="0 0 340 170" className="ov2310-svg" role="presentation"><text x="170" y="60" className="ov2310-t">target 27: last digit 7</text><text x="170" y="100" className="ov2310-d">numbers end in 7</text></svg>
          <div className="ov2310-cap">Target sum 27, units digit k = 7</div>
        </div>
        <div className="ov2310-s ov2310-s1">
          <svg viewBox="0 0 340 170" className="ov2310-svg" role="presentation"><rect x="140" y="50" width="54" height="40" rx="6" className="ov2310-h"/><text x="167.0" y="75.0" className="ov2310-t">7</text><text x="167.0" y="106" className="ov2310-d">1 number</text></svg>
          <div className="ov2310-cap">Count 1: 7 already ends in 7, so one number is enough</div>
        </div>
        <div className="ov2310-s ov2310-s2">
          <svg viewBox="0 0 340 170" className="ov2310-svg" role="presentation"><rect x="60" y="50" width="64" height="40" rx="6" className="ov2310-h"/><text x="92.0" y="75.0" className="ov2310-t">7</text><rect x="130" y="50" width="64" height="40" rx="6" className="ov2310-b"/><text x="162.0" y="75.0" className="ov2310-t">14</text><rect x="200" y="50" width="64" height="40" rx="6" className="ov2310-b"/><text x="232.0" y="75.0" className="ov2310-t">21</text><text x="170" y="150" className="ov2310-t">answer 1</text></svg>
          <div className="ov2310-cap">Count 2 would give 14 and count 3 gives 21: only count 1 fits the target</div>
        </div>
      </div>
      <div className="ov2310-goal">Goal: count how many numbers end in k so their total's last digit matches the target; the units digit repeats every ten counts</div>
    </div>
  )
}
