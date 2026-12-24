const css = `
.ov2346{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2346-title{font-size:0.9rem;color:var(--text-dim)}
.ov2346-stage{display:grid}
.ov2346-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2346-svg{width:100%;height:auto;max-height:190px}
.ov2346-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2346-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2346-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2346-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2346-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2346-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2346-f{fill:var(--primary)}
.ov2346-p{transform-box:fill-box;transform-origin:center;animation:ov2346-pulse 1.6s ease-in-out infinite}
.ov2346-m{animation:ov2346-mv 2s ease-in-out infinite}
.ov2346-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2346-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2346-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2346-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2346-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2346-s0{animation-name:ov2346-k0}
@keyframes ov2346-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2346-s1{animation-name:ov2346-k1}
@keyframes ov2346-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2346-s2{animation-name:ov2346-k2}
@media (prefers-reduced-motion: reduce){.ov2346-s{animation:none!important;opacity:0}.ov2346-s2{animation:none!important;opacity:1}.ov2346-m,.ov2346-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2346" role="img" aria-label="Compute the Rank as a Percentage: rank students by mark inside each department, then convert the rank to a percentage of the group size">
      <style>{css}</style>
      <div className="ov2346-title">Compute the Rank as a Percentage</div>
      <div className="ov2346-stage">
        <div className="ov2346-s ov2346-s0">
          <svg viewBox="0 0 340 170" className="ov2346-svg" role="presentation"><rect x="80" y="50" width="58" height="40" rx="6" className="ov2346-b"/><text x="109.0" y="75.0" className="ov2346-t">90</text><text x="109.0" y="106" className="ov2346-d">Ann</text><rect x="144" y="50" width="58" height="40" rx="6" className="ov2346-b"/><text x="173.0" y="75.0" className="ov2346-t">70</text><text x="173.0" y="106" className="ov2346-d">Bo</text><rect x="208" y="50" width="58" height="40" rx="6" className="ov2346-b"/><text x="237.0" y="75.0" className="ov2346-t">80</text><text x="237.0" y="106" className="ov2346-d">Cy</text></svg>
          <div className="ov2346-cap">Department D1 marks (invented): 90, 70, 80</div>
        </div>
        <div className="ov2346-s ov2346-s1">
          <svg viewBox="0 0 340 170" className="ov2346-svg" role="presentation"><rect x="80" y="50" width="58" height="40" rx="6" className="ov2346-h"/><text x="109.0" y="75.0" className="ov2346-t">90</text><text x="109.0" y="106" className="ov2346-d">1st</text><rect x="144" y="50" width="58" height="40" rx="6" className="ov2346-h"/><text x="173.0" y="75.0" className="ov2346-t">80</text><text x="173.0" y="106" className="ov2346-d">2nd</text><rect x="208" y="50" width="58" height="40" rx="6" className="ov2346-h"/><text x="237.0" y="75.0" className="ov2346-t">70</text><text x="237.0" y="106" className="ov2346-d">3rd</text></svg>
          <div className="ov2346-cap">Sort inside the department: 90 is first, 80 second, 70 third</div>
        </div>
        <div className="ov2346-s ov2346-s2">
          <svg viewBox="0 0 340 170" className="ov2346-svg" role="presentation"><rect x="80" y="50" width="58" height="40" rx="6" className="ov2346-b"/><text x="109.0" y="75.0" className="ov2346-t">0%</text><rect x="144" y="50" width="58" height="40" rx="6" className="ov2346-h"/><text x="173.0" y="75.0" className="ov2346-t">50%</text><rect x="208" y="50" width="58" height="40" rx="6" className="ov2346-b"/><text x="237.0" y="75.0" className="ov2346-t">100%</text><text x="170" y="140" className="ov2346-d">rank percentage</text></svg>
          <div className="ov2346-cap">Percent = (rank minus 1) over (group size minus 1) times 100: 2nd is 50</div>
        </div>
      </div>
      <div className="ov2346-goal">Goal: rank students by mark inside each department, then convert the rank to a percentage of the group size</div>
    </div>
  )
}
