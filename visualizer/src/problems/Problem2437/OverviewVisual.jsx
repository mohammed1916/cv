const css = `
.ov2437{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2437-title{font-size:0.9rem;color:var(--text-dim)}
.ov2437-stage{display:grid}
.ov2437-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2437-svg{width:100%;height:auto;max-height:190px}
.ov2437-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2437-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2437-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2437-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2437-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2437-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2437-f{fill:var(--primary)}
.ov2437-p{transform-box:fill-box;transform-origin:center;animation:ov2437-pulse 1.6s ease-in-out infinite}
.ov2437-m{animation:ov2437-mv 2s ease-in-out infinite}
.ov2437-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2437-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2437-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2437-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2437-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2437-s0{animation-name:ov2437-k0}
@keyframes ov2437-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2437-s1{animation-name:ov2437-k1}
@keyframes ov2437-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2437-s2{animation-name:ov2437-k2}
@media (prefers-reduced-motion: reduce){.ov2437-s{animation:none!important;opacity:0}.ov2437-s2{animation:none!important;opacity:1}.ov2437-m,.ov2437-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2437" role="img" aria-label="Number of Valid Clock Times: count the hours and minutes that fit each half of the pattern, then multiply the two counts">
      <style>{css}</style>
      <div className="ov2437-title">Number of Valid Clock Times</div>
      <div className="ov2437-stage">
        <div className="ov2437-s ov2437-s0">
          <svg viewBox="0 0 340 170" className="ov2437-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2437-b"/><text x="82.0" y="75.0" className="ov2437-t">H1</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2437-b"/><text x="132.0" y="75.0" className="ov2437-t">H2</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2437-b"/><text x="182.0" y="75.0" className="ov2437-t">:</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2437-b"/><text x="232.0" y="75.0" className="ov2437-t">M1</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2437-b"/><text x="282.0" y="75.0" className="ov2437-t">M2</text></svg>
          <div className="ov2437-cap">Pattern ?0:3? with hours and minutes fields</div>
        </div>
        <div className="ov2437-s ov2437-s1">
          <svg viewBox="0 0 340 170" className="ov2437-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2437-h"/><text x="82.0" y="75.0" className="ov2437-t">H1</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2437-h"/><text x="132.0" y="75.0" className="ov2437-t">H2</text><rect x="190" y="50" width="44" height="40" rx="6" className="ov2437-h"/><text x="212.0" y="75.0" className="ov2437-t">M1</text><rect x="240" y="50" width="44" height="40" rx="6" className="ov2437-h"/><text x="262.0" y="75.0" className="ov2437-t">M2</text><text x="170" y="140" className="ov2437-d">count each half</text></svg>
          <div className="ov2437-cap">Hour digits fit the pattern in some ways; minute digits in others</div>
        </div>
        <div className="ov2437-s ov2437-s2">
          <svg viewBox="0 0 340 170" className="ov2437-svg" role="presentation"><text x="170" y="120" className="ov2437-t">hour count times minute count</text></svg>
          <div className="ov2437-cap">Multiply the hour count and minute count for the answer</div>
        </div>
      </div>
      <div className="ov2437-goal">Goal: count the hours and minutes that fit each half of the pattern, then multiply the two counts</div>
    </div>
  )
}
