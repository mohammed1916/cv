const css = `
.ov2469{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2469-title{font-size:0.9rem;color:var(--text-dim)}
.ov2469-stage{display:grid}
.ov2469-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2469-svg{width:100%;height:auto;max-height:190px}
.ov2469-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2469-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2469-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2469-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2469-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2469-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2469-f{fill:var(--primary)}
.ov2469-p{transform-box:fill-box;transform-origin:center;animation:ov2469-pulse 1.6s ease-in-out infinite}
.ov2469-m{animation:ov2469-mv 2s ease-in-out infinite}
.ov2469-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2469-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2469-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2469-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2469-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2469-s0{animation-name:ov2469-k0}
@keyframes ov2469-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2469-s1{animation-name:ov2469-k1}
@keyframes ov2469-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2469-s2{animation-name:ov2469-k2}
@media (prefers-reduced-motion: reduce){.ov2469-s{animation:none!important;opacity:0}.ov2469-s2{animation:none!important;opacity:1}.ov2469-m,.ov2469-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2469" role="img" aria-label="Convert the Temperature: convert a Celsius temperature to Kelvin and Fahrenheit using the given formulas">
      <style>{css}</style>
      <div className="ov2469-title">Convert the Temperature</div>
      <div className="ov2469-stage">
        <div className="ov2469-s ov2469-s0">
          <svg viewBox="0 0 340 170" className="ov2469-svg" role="presentation"><rect x="130" y="50" width="84" height="40" rx="6" className="ov2469-b"/><text x="172.0" y="75.0" className="ov2469-t">36 C</text></svg>
          <div className="ov2469-cap">Celsius 36: Kelvin is C plus 273.15</div>
        </div>
        <div className="ov2469-s ov2469-s1">
          <svg viewBox="0 0 340 170" className="ov2469-svg" role="presentation"><rect x="120" y="50" width="104" height="40" rx="6" className="ov2469-h"/><text x="172.0" y="75.0" className="ov2469-t">309.15 K</text></svg>
          <div className="ov2469-cap">Kelvin: 36 + 273.15 = 309.15</div>
        </div>
        <div className="ov2469-s ov2469-s2">
          <svg viewBox="0 0 340 170" className="ov2469-svg" role="presentation"><rect x="120" y="110" width="104" height="40" rx="6" className="ov2469-a"/><text x="172.0" y="135.0" className="ov2469-t">96.80 F</text><text x="170" y="160" className="ov2469-t">answer 309.15 96.80</text></svg>
          <div className="ov2469-cap">Fahrenheit: 36 times 1.8 plus 32 = 96.8</div>
        </div>
      </div>
      <div className="ov2469-goal">Goal: convert a Celsius temperature to Kelvin and Fahrenheit using the given formulas</div>
    </div>
  )
}
