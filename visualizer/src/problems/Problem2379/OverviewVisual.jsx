const css = `
.ov2379{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2379-title{font-size:0.9rem;color:var(--text-dim)}
.ov2379-stage{display:grid}
.ov2379-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2379-svg{width:100%;height:auto;max-height:190px}
.ov2379-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2379-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2379-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2379-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2379-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2379-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2379-f{fill:var(--primary)}
.ov2379-p{transform-box:fill-box;transform-origin:center;animation:ov2379-pulse 1.6s ease-in-out infinite}
.ov2379-m{animation:ov2379-mv 2s ease-in-out infinite}
.ov2379-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2379-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2379-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2379-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2379-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2379-s0{animation-name:ov2379-k0}
@keyframes ov2379-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2379-s1{animation-name:ov2379-k1}
@keyframes ov2379-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2379-s2{animation-name:ov2379-k2}
@media (prefers-reduced-motion: reduce){.ov2379-s{animation:none!important;opacity:0}.ov2379-s2{animation:none!important;opacity:1}.ov2379-m,.ov2379-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2379" role="img" aria-label="Minimum Recolors to Get K Consecutive Black Blocks: slide a window of k blocks and track how many white blocks it holds, since each white block needs one recolor">
      <style>{css}</style>
      <div className="ov2379-title">Minimum Recolors to Get K Consecutive Black Blocks</div>
      <div className="ov2379-stage">
        <div className="ov2379-s ov2379-s0">
          <svg viewBox="0 0 340 170" className="ov2379-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="82.0" y="75.0" className="ov2379-t">W</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="132.0" y="75.0" className="ov2379-t">B</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="182.0" y="75.0" className="ov2379-t">W</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="232.0" y="75.0" className="ov2379-t">B</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="282.0" y="75.0" className="ov2379-t">B</text></svg>
          <div className="ov2379-cap">Blocks W B W B B and k = 3</div>
        </div>
        <div className="ov2379-s ov2379-s1">
          <svg viewBox="0 0 340 170" className="ov2379-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2379-h"/><text x="82.0" y="75.0" className="ov2379-t">W</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2379-h"/><text x="132.0" y="75.0" className="ov2379-t">B</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2379-h"/><text x="182.0" y="75.0" className="ov2379-t">W</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="232.0" y="75.0" className="ov2379-t">B</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="282.0" y="75.0" className="ov2379-t">B</text><text x="170" y="140" className="ov2379-d">2 whites</text></svg>
          <div className="ov2379-cap">Window of 3 at start holds 2 whites: 2 recolors</div>
        </div>
        <div className="ov2379-s ov2379-s2">
          <svg viewBox="0 0 340 170" className="ov2379-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="82.0" y="75.0" className="ov2379-t">W</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2379-h"/><text x="132.0" y="75.0" className="ov2379-t">B</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2379-h"/><text x="182.0" y="75.0" className="ov2379-t">W</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2379-h"/><text x="232.0" y="75.0" className="ov2379-t">B</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2379-b"/><text x="282.0" y="75.0" className="ov2379-t">B</text><text x="170" y="160" className="ov2379-t">answer 1</text></svg>
          <div className="ov2379-cap">Slide right: window BWB has 1 white; minimum is 1</div>
        </div>
      </div>
      <div className="ov2379-goal">Goal: slide a window of k blocks and track how many white blocks it holds, since each white block needs one recolor</div>
    </div>
  )
}
