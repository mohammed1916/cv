const css = `
.ov2418{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2418-title{font-size:0.9rem;color:var(--text-dim)}
.ov2418-stage{display:grid}
.ov2418-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2418-svg{width:100%;height:auto;max-height:190px}
.ov2418-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2418-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2418-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2418-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2418-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2418-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2418-f{fill:var(--primary)}
.ov2418-p{transform-box:fill-box;transform-origin:center;animation:ov2418-pulse 1.6s ease-in-out infinite}
.ov2418-m{animation:ov2418-mv 2s ease-in-out infinite}
.ov2418-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2418-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2418-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2418-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2418-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2418-s0{animation-name:ov2418-k0}
@keyframes ov2418-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2418-s1{animation-name:ov2418-k1}
@keyframes ov2418-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2418-s2{animation-name:ov2418-k2}
@media (prefers-reduced-motion: reduce){.ov2418-s{animation:none!important;opacity:0}.ov2418-s2{animation:none!important;opacity:1}.ov2418-m,.ov2418-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2418" role="img" aria-label="Sort the People: pair each name with its height and repeatedly take the tallest remaining person">
      <style>{css}</style>
      <div className="ov2418-title">Sort the People</div>
      <div className="ov2418-stage">
        <div className="ov2418-s ov2418-s0">
          <svg viewBox="0 0 340 170" className="ov2418-svg" role="presentation"><rect x="60" y="50" width="78" height="40" rx="6" className="ov2418-b"/><text x="99.0" y="75.0" className="ov2418-t">Ann 160</text><rect x="144" y="50" width="78" height="40" rx="6" className="ov2418-b"/><text x="183.0" y="75.0" className="ov2418-t">Bo 180</text><rect x="228" y="50" width="78" height="40" rx="6" className="ov2418-b"/><text x="267.0" y="75.0" className="ov2418-t">Cy 170</text></svg>
          <div className="ov2418-cap">Names with heights: Ann 160, Bo 180, Cy 170</div>
        </div>
        <div className="ov2418-s ov2418-s1">
          <svg viewBox="0 0 340 170" className="ov2418-svg" role="presentation"><rect x="100" y="50" width="84" height="40" rx="6" className="ov2418-h"/><text x="142.0" y="75.0" className="ov2418-t">Bo 180</text><rect x="190" y="50" width="84" height="40" rx="6" className="ov2418-h"/><text x="232.0" y="75.0" className="ov2418-t">Cy 170</text></svg>
          <div className="ov2418-cap">Tallest remaining: Bo 180, then Cy 170</div>
        </div>
        <div className="ov2418-s ov2418-s2">
          <svg viewBox="0 0 340 170" className="ov2418-svg" role="presentation"><rect x="80" y="100" width="64" height="40" rx="6" className="ov2418-a"/><text x="112.0" y="125.0" className="ov2418-t">Bo</text><rect x="150" y="100" width="64" height="40" rx="6" className="ov2418-a"/><text x="182.0" y="125.0" className="ov2418-t">Cy</text><rect x="220" y="100" width="64" height="40" rx="6" className="ov2418-a"/><text x="252.0" y="125.0" className="ov2418-t">Ann</text><text x="170" y="160" className="ov2418-t">tallest first</text></svg>
          <div className="ov2418-cap">Sorted tallest first: Bo, Cy, Ann</div>
        </div>
      </div>
      <div className="ov2418-goal">Goal: pair each name with its height and repeatedly take the tallest remaining person</div>
    </div>
  )
}
