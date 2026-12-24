const css = `
.ov2462{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2462-title{font-size:0.9rem;color:var(--text-dim)}
.ov2462-stage{display:grid}
.ov2462-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2462-svg{width:100%;height:auto;max-height:190px}
.ov2462-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2462-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2462-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2462-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2462-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2462-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2462-f{fill:var(--primary)}
.ov2462-p{transform-box:fill-box;transform-origin:center;animation:ov2462-pulse 1.6s ease-in-out infinite}
.ov2462-m{animation:ov2462-mv 2s ease-in-out infinite}
.ov2462-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2462-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2462-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2462-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2462-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2462-s0{animation-name:ov2462-k0}
@keyframes ov2462-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2462-s1{animation-name:ov2462-k1}
@keyframes ov2462-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2462-s2{animation-name:ov2462-k2}
@media (prefers-reduced-motion: reduce){.ov2462-s{animation:none!important;opacity:0}.ov2462-s2{animation:none!important;opacity:1}.ov2462-m,.ov2462-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2462" role="img" aria-label="Total Cost to Hire K Workers: keep a front pool and a back pool of candidates and always hire the cheaper candidate, using heaps">
      <style>{css}</style>
      <div className="ov2462-title">Total Cost to Hire K Workers</div>
      <div className="ov2462-stage">
        <div className="ov2462-s ov2462-s0">
          <svg viewBox="0 0 340 170" className="ov2462-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2462-b"/><text x="65.0" y="75.0" className="ov2462-t">17</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2462-b"/><text x="121.0" y="75.0" className="ov2462-t">12</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2462-b"/><text x="177.0" y="75.0" className="ov2462-t">10</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2462-b"/><text x="233.0" y="75.0" className="ov2462-t">2</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2462-b"/><text x="289.0" y="75.0" className="ov2462-t">7</text></svg>
          <div className="ov2462-cap">Costs 17 12 10 2 7; hire 3 workers with 2 candidates at each end</div>
        </div>
        <div className="ov2462-s ov2462-s1">
          <svg viewBox="0 0 340 170" className="ov2462-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2462-h"/><text x="65.0" y="75.0" className="ov2462-t">17</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2462-h"/><text x="121.0" y="75.0" className="ov2462-t">12</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2462-b"/><text x="177.0" y="75.0" className="ov2462-t">10</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2462-h"/><text x="233.0" y="75.0" className="ov2462-t">2</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2462-h"/><text x="289.0" y="75.0" className="ov2462-t">7</text><text x="170" y="140" className="ov2462-d">hire 2</text></svg>
          <div className="ov2462-cap">Front pool 17 12 and back pool 7 and 2: cheapest is 2 from the back</div>
        </div>
        <div className="ov2462-s ov2462-s2">
          <svg viewBox="0 0 340 170" className="ov2462-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2462-a"/><text x="177.0" y="135.0" className="ov2462-t">19</text><text x="170" y="160" className="ov2462-t">answer 19</text></svg>
          <div className="ov2462-cap">Hire 7 and 10 next: total 2 + 7 + 10 = 19</div>
        </div>
      </div>
      <div className="ov2462-goal">Goal: keep a front pool and a back pool of candidates and always hire the cheaper candidate, using heaps</div>
    </div>
  )
}
