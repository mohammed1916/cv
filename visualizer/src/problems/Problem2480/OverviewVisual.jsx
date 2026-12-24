const css = `
.ov2480{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2480-title{font-size:0.9rem;color:var(--text-dim)}
.ov2480-stage{display:grid}
.ov2480-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2480-svg{width:100%;height:auto;max-height:190px}
.ov2480-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2480-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2480-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2480-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2480-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2480-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2480-f{fill:var(--primary)}
.ov2480-p{transform-box:fill-box;transform-origin:center;animation:ov2480-pulse 1.6s ease-in-out infinite}
.ov2480-m{animation:ov2480-mv 2s ease-in-out infinite}
.ov2480-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2480-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2480-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2480-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2480-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2480-s0{animation-name:ov2480-k0}
@keyframes ov2480-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2480-s1{animation-name:ov2480-k1}
@keyframes ov2480-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2480-s2{animation-name:ov2480-k2}
@media (prefers-reduced-motion: reduce){.ov2480-s{animation:none!important;opacity:0}.ov2480-s2{animation:none!important;opacity:1}.ov2480-m,.ov2480-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2480" role="img" aria-label="Form a Chemical Bond: SQL teaching model: pair every metal with every nonmetal in a self join, then keep the pairs whose electron counts add up to 8">
      <style>{css}</style>
      <div className="ov2480-title">Form a Chemical Bond</div>
      <div className="ov2480-stage">
        <div className="ov2480-s ov2480-s0">
          <svg viewBox="0 0 340 170" className="ov2480-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2480-b"/><text x="112.0" y="75.0" className="ov2480-t">Na 1</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2480-b"/><text x="182.0" y="75.0" className="ov2480-t">Cl 7</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2480-b"/><text x="252.0" y="75.0" className="ov2480-t">Mg 2</text></svg>
          <div className="ov2480-cap">Elements with type and electrons (invented): Na metal 1, Cl nonmetal 7, Mg metal 2</div>
        </div>
        <div className="ov2480-s ov2480-s1">
          <svg viewBox="0 0 340 170" className="ov2480-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2480-h"/><text x="147.0" y="75.0" className="ov2480-t">Na-Cl</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2480-h"/><text x="247.0" y="75.0" className="ov2480-t">Mg-Cl</text></svg>
          <div className="ov2480-cap">Self join: every metal paired with every nonmetal</div>
        </div>
        <div className="ov2480-s ov2480-s2">
          <svg viewBox="0 0 340 170" className="ov2480-svg" role="presentation"><rect x="130" y="110" width="94" height="40" rx="6" className="ov2480-a"/><text x="177.0" y="135.0" className="ov2480-t">Na-Cl 8</text><text x="170" y="160" className="ov2480-t">answer Na Cl</text></svg>
          <div className="ov2480-cap">Keep pairs whose electrons sum to 8: Na and Cl give 8</div>
        </div>
      </div>
      <div className="ov2480-goal">Goal: SQL teaching model: pair every metal with every nonmetal in a self join, then keep the pairs whose electron counts add up to 8</div>
    </div>
  )
}
