const css = `
.ov2377{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2377-title{font-size:0.9rem;color:var(--text-dim)}
.ov2377-stage{display:grid}
.ov2377-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2377-svg{width:100%;height:auto;max-height:190px}
.ov2377-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2377-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2377-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2377-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2377-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2377-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2377-f{fill:var(--primary)}
.ov2377-p{transform-box:fill-box;transform-origin:center;animation:ov2377-pulse 1.6s ease-in-out infinite}
.ov2377-m{animation:ov2377-mv 2s ease-in-out infinite}
.ov2377-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2377-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2377-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2377-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2377-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2377-s0{animation-name:ov2377-k0}
@keyframes ov2377-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2377-s1{animation-name:ov2377-k1}
@keyframes ov2377-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2377-s2{animation-name:ov2377-k2}
@media (prefers-reduced-motion: reduce){.ov2377-s{animation:none!important;opacity:0}.ov2377-s2{animation:none!important;opacity:1}.ov2377-m,.ov2377-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2377" role="img" aria-label="Sort the Olympic Table: order the medal table by gold, then silver, then bronze, then country name">
      <style>{css}</style>
      <div className="ov2377-title">Sort the Olympic Table</div>
      <div className="ov2377-stage">
        <div className="ov2377-s ov2377-s0">
          <svg viewBox="0 0 340 170" className="ov2377-svg" role="presentation"><rect x="60" y="50" width="86" height="40" rx="6" className="ov2377-b"/><text x="103.0" y="75.0" className="ov2377-t">Ro 2 1 0</text><rect x="152" y="50" width="86" height="40" rx="6" className="ov2377-b"/><text x="195.0" y="75.0" className="ov2377-t">Fi 2 0 3</text><rect x="244" y="50" width="86" height="40" rx="6" className="ov2377-b"/><text x="287.0" y="75.0" className="ov2377-t">Ne 1 2 2</text></svg>
          <div className="ov2377-cap">Rows (country, gold, silver, bronze) invented</div>
        </div>
        <div className="ov2377-s ov2377-s1">
          <svg viewBox="0 0 340 170" className="ov2377-svg" role="presentation"><rect x="60" y="50" width="86" height="40" rx="6" className="ov2377-h"/><text x="103.0" y="75.0" className="ov2377-t">Ro 2 1 0</text><rect x="152" y="50" width="86" height="40" rx="6" className="ov2377-h"/><text x="195.0" y="75.0" className="ov2377-t">Fi 2 0 3</text><rect x="244" y="50" width="86" height="40" rx="6" className="ov2377-b"/><text x="287.0" y="75.0" className="ov2377-t">Ne 1 2 2</text></svg>
          <div className="ov2377-cap">Gold first: Ro and Fi tie at 2 gold, so silver breaks the tie</div>
        </div>
        <div className="ov2377-s ov2377-s2">
          <svg viewBox="0 0 340 170" className="ov2377-svg" role="presentation"><rect x="100" y="100" width="64" height="40" rx="6" className="ov2377-a"/><text x="132.0" y="125.0" className="ov2377-t">Ro</text><rect x="170" y="100" width="64" height="40" rx="6" className="ov2377-a"/><text x="202.0" y="125.0" className="ov2377-t">Fi</text><rect x="240" y="100" width="64" height="40" rx="6" className="ov2377-a"/><text x="272.0" y="125.0" className="ov2377-t">Ne</text></svg>
          <div className="ov2377-cap">Final order: Ro, Fi, Ne</div>
        </div>
      </div>
      <div className="ov2377-goal">Goal: order the medal table by gold, then silver, then bronze, then country name</div>
    </div>
  )
}
