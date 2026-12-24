const css = `
.ov2408{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2408-title{font-size:0.9rem;color:var(--text-dim)}
.ov2408-stage{display:grid}
.ov2408-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2408-svg{width:100%;height:auto;max-height:190px}
.ov2408-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2408-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2408-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2408-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2408-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2408-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2408-f{fill:var(--primary)}
.ov2408-p{transform-box:fill-box;transform-origin:center;animation:ov2408-pulse 1.6s ease-in-out infinite}
.ov2408-m{animation:ov2408-mv 2s ease-in-out infinite}
.ov2408-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2408-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2408-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2408-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2408-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2408-s0{animation-name:ov2408-k0}
@keyframes ov2408-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2408-s1{animation-name:ov2408-k1}
@keyframes ov2408-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2408-s2{animation-name:ov2408-k2}
@media (prefers-reduced-motion: reduce){.ov2408-s{animation:none!important;opacity:0}.ov2408-s2{animation:none!important;opacity:1}.ov2408-m,.ov2408-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2408" role="img" aria-label="Design SQL: keep a small table of rows with auto-counting ids, then answer cell lookups after inserts and deletes">
      <style>{css}</style>
      <div className="ov2408-title">Design SQL</div>
      <div className="ov2408-stage">
        <div className="ov2408-s ov2408-s0">
          <svg viewBox="0 0 340 170" className="ov2408-svg" role="presentation"><rect x="60" y="50" width="84" height="40" rx="6" className="ov2408-b"/><text x="102.0" y="75.0" className="ov2408-t">id 1</text><text x="170" y="120" className="ov2408-d">next id 2</text></svg>
          <div className="ov2408-cap">Table starts empty; insert a row and the id counter increases</div>
        </div>
        <div className="ov2408-s ov2408-s1">
          <svg viewBox="0 0 340 170" className="ov2408-svg" role="presentation"><rect x="60" y="50" width="84" height="40" rx="6" className="ov2408-f"/><text x="102.0" y="75.0" className="ov2408-t">id 1 x</text><rect x="150" y="50" width="84" height="40" rx="6" className="ov2408-h"/><text x="192.0" y="75.0" className="ov2408-t">id 2 y</text></svg>
          <div className="ov2408-cap">Insert a second row, then delete the first</div>
        </div>
        <div className="ov2408-s ov2408-s2">
          <svg viewBox="0 0 340 170" className="ov2408-svg" role="presentation"><rect x="110" y="100" width="104" height="40" rx="6" className="ov2408-a"/><text x="162.0" y="125.0" className="ov2408-t">id 2 y</text><text x="170" y="160" className="ov2408-t">lookup y</text></svg>
          <div className="ov2408-cap">Lookup of row 2 cell returns y; the deleted row returns nothing</div>
        </div>
      </div>
      <div className="ov2408-goal">Goal: keep a small table of rows with auto-counting ids, then answer cell lookups after inserts and deletes</div>
    </div>
  )
}
