const css = `
.ov2356{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2356-title{font-size:0.9rem;color:var(--text-dim)}
.ov2356-stage{display:grid}
.ov2356-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2356-svg{width:100%;height:auto;max-height:190px}
.ov2356-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2356-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2356-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2356-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2356-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2356-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2356-f{fill:var(--primary)}
.ov2356-p{transform-box:fill-box;transform-origin:center;animation:ov2356-pulse 1.6s ease-in-out infinite}
.ov2356-m{animation:ov2356-mv 2s ease-in-out infinite}
.ov2356-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2356-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2356-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2356-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2356-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2356-s0{animation-name:ov2356-k0}
@keyframes ov2356-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2356-s1{animation-name:ov2356-k1}
@keyframes ov2356-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2356-s2{animation-name:ov2356-k2}
@media (prefers-reduced-motion: reduce){.ov2356-s{animation:none!important;opacity:0}.ov2356-s2{animation:none!important;opacity:1}.ov2356-m,.ov2356-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2356" role="img" aria-label="Number of Unique Subjects Taught by Each Teacher: count the distinct subjects each teacher covers, ignoring repeated rows">
      <style>{css}</style>
      <div className="ov2356-title">Number of Unique Subjects Taught by Each Teacher</div>
      <div className="ov2356-stage">
        <div className="ov2356-s ov2356-s0">
          <svg viewBox="0 0 340 170" className="ov2356-svg" role="presentation"><rect x="60" y="50" width="78" height="40" rx="6" className="ov2356-b"/><text x="99.0" y="75.0" className="ov2356-t">T1 math</text><rect x="144" y="50" width="78" height="40" rx="6" className="ov2356-b"/><text x="183.0" y="75.0" className="ov2356-t">T1 math</text><rect x="228" y="50" width="78" height="40" rx="6" className="ov2356-b"/><text x="267.0" y="75.0" className="ov2356-t">T1 art</text></svg>
          <div className="ov2356-cap">Teaching rows with repeats: T1 math, T1 math, T1 art</div>
        </div>
        <div className="ov2356-s ov2356-s1">
          <svg viewBox="0 0 340 170" className="ov2356-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2356-h"/><text x="147.0" y="75.0" className="ov2356-t">T1 math</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2356-h"/><text x="247.0" y="75.0" className="ov2356-t">T1 art</text></svg>
          <div className="ov2356-cap">Remove duplicate rows: T1 keeps math and art</div>
        </div>
        <div className="ov2356-s ov2356-s2">
          <svg viewBox="0 0 340 170" className="ov2356-svg" role="presentation"><text x="170" y="130" className="ov2356-t">T1 teaches 2 unique subjects</text></svg>
          <div className="ov2356-cap">Count distinct subjects for T1: 2</div>
        </div>
      </div>
      <div className="ov2356-goal">Goal: count the distinct subjects each teacher covers, ignoring repeated rows</div>
    </div>
  )
}
