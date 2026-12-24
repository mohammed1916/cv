const css = `
.ov2358{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2358-title{font-size:0.9rem;color:var(--text-dim)}
.ov2358-stage{display:grid}
.ov2358-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2358-svg{width:100%;height:auto;max-height:190px}
.ov2358-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2358-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2358-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2358-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2358-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2358-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2358-f{fill:var(--primary)}
.ov2358-p{transform-box:fill-box;transform-origin:center;animation:ov2358-pulse 1.6s ease-in-out infinite}
.ov2358-m{animation:ov2358-mv 2s ease-in-out infinite}
.ov2358-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2358-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2358-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2358-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2358-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2358-s0{animation-name:ov2358-k0}
@keyframes ov2358-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2358-s1{animation-name:ov2358-k1}
@keyframes ov2358-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2358-s2{animation-name:ov2358-k2}
@media (prefers-reduced-motion: reduce){.ov2358-s{animation:none!important;opacity:0}.ov2358-s2{animation:none!important;opacity:1}.ov2358-m,.ov2358-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2358" role="img" aria-label="Maximum Number of Groups Entering a Competition: each group must be strictly larger than the previous one, so fill groups of size one, two, three and so on">
      <style>{css}</style>
      <div className="ov2358-title">Maximum Number of Groups Entering a Competition</div>
      <div className="ov2358-stage">
        <div className="ov2358-s ov2358-s0">
          <svg viewBox="0 0 340 170" className="ov2358-svg" role="presentation"><text x="170" y="60" className="ov2358-t">10 students</text></svg>
          <div className="ov2358-cap">10 students to place into groups</div>
        </div>
        <div className="ov2358-s ov2358-s1">
          <svg viewBox="0 0 340 170" className="ov2358-svg" role="presentation"><rect x="90" y="50" width="54" height="40" rx="6" className="ov2358-b"/><text x="117.0" y="75.0" className="ov2358-t">1</text><rect x="150" y="50" width="54" height="40" rx="6" className="ov2358-b"/><text x="177.0" y="75.0" className="ov2358-t">2</text><rect x="210" y="50" width="54" height="40" rx="6" className="ov2358-b"/><text x="237.0" y="75.0" className="ov2358-t">3</text><text x="170" y="130" className="ov2358-d">6 used</text></svg>
          <div className="ov2358-cap">Groups of sizes 1, 2, 3 use 6 students</div>
        </div>
        <div className="ov2358-s ov2358-s2">
          <svg viewBox="0 0 340 170" className="ov2358-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2358-h"/><text x="82.0" y="75.0" className="ov2358-t">1</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2358-h"/><text x="132.0" y="75.0" className="ov2358-t">2</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2358-h"/><text x="182.0" y="75.0" className="ov2358-t">3</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2358-h"/><text x="232.0" y="75.0" className="ov2358-t">4</text><text x="170" y="150" className="ov2358-t">answer 4 groups</text></svg>
          <div className="ov2358-cap">Next size 4 would need 10 total: 1+2+3+4 is 10, so 4 groups</div>
        </div>
      </div>
      <div className="ov2358-goal">Goal: each group must be strictly larger than the previous one, so fill groups of size one, two, three and so on</div>
    </div>
  )
}
