const css = `
.ov2404{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2404-title{font-size:0.9rem;color:var(--text-dim)}
.ov2404-stage{display:grid}
.ov2404-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2404-svg{width:100%;height:auto;max-height:190px}
.ov2404-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2404-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2404-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2404-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2404-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2404-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2404-f{fill:var(--primary)}
.ov2404-p{transform-box:fill-box;transform-origin:center;animation:ov2404-pulse 1.6s ease-in-out infinite}
.ov2404-m{animation:ov2404-mv 2s ease-in-out infinite}
.ov2404-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2404-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2404-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2404-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2404-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2404-s0{animation-name:ov2404-k0}
@keyframes ov2404-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2404-s1{animation-name:ov2404-k1}
@keyframes ov2404-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2404-s2{animation-name:ov2404-k2}
@media (prefers-reduced-motion: reduce){.ov2404-s{animation:none!important;opacity:0}.ov2404-s2{animation:none!important;opacity:1}.ov2404-m,.ov2404-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2404" role="img" aria-label="Most Frequent Even Element: count only the even values, then keep the one with the highest count, preferring the smaller value on a tie">
      <style>{css}</style>
      <div className="ov2404-title">Most Frequent Even Element</div>
      <div className="ov2404-stage">
        <div className="ov2404-s ov2404-s0">
          <svg viewBox="0 0 340 170" className="ov2404-svg" role="presentation"><rect x="20" y="50" width="46" height="40" rx="6" className="ov2404-b"/><text x="43.0" y="75.0" className="ov2404-t">0</text><rect x="72" y="50" width="46" height="40" rx="6" className="ov2404-b"/><text x="95.0" y="75.0" className="ov2404-t">2</text><rect x="124" y="50" width="46" height="40" rx="6" className="ov2404-b"/><text x="147.0" y="75.0" className="ov2404-t">4</text><rect x="176" y="50" width="46" height="40" rx="6" className="ov2404-b"/><text x="199.0" y="75.0" className="ov2404-t">4</text><rect x="228" y="50" width="46" height="40" rx="6" className="ov2404-b"/><text x="251.0" y="75.0" className="ov2404-t">2</text><rect x="280" y="50" width="46" height="40" rx="6" className="ov2404-b"/><text x="303.0" y="75.0" className="ov2404-t">3</text></svg>
          <div className="ov2404-cap">Values 0 2 4 4 2 3: odd values are ignored</div>
        </div>
        <div className="ov2404-s ov2404-s1">
          <svg viewBox="0 0 340 170" className="ov2404-svg" role="presentation"><rect x="60" y="50" width="70" height="40" rx="6" className="ov2404-b"/><text x="95.0" y="75.0" className="ov2404-t">0 1</text><rect x="136" y="50" width="70" height="40" rx="6" className="ov2404-h"/><text x="171.0" y="75.0" className="ov2404-t">2 2</text><rect x="212" y="50" width="70" height="40" rx="6" className="ov2404-h"/><text x="247.0" y="75.0" className="ov2404-t">4 2</text></svg>
          <div className="ov2404-cap">Even values counted: 0 once, 2 twice, 4 twice</div>
        </div>
        <div className="ov2404-s ov2404-s2">
          <svg viewBox="0 0 340 170" className="ov2404-svg" role="presentation"><rect x="150" y="110" width="70" height="40" rx="6" className="ov2404-a"/><text x="185.0" y="135.0" className="ov2404-t">2</text><text x="170" y="160" className="ov2404-t">answer 2</text></svg>
          <div className="ov2404-cap">Tie between 2 and 4: the smaller value 2 wins</div>
        </div>
      </div>
      <div className="ov2404-goal">Goal: count only the even values, then keep the one with the highest count, preferring the smaller value on a tie</div>
    </div>
  )
}
