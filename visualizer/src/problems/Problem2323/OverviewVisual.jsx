const css = `
.ov2323{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2323-title{font-size:0.9rem;color:var(--text-dim)}
.ov2323-stage{display:grid}
.ov2323-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2323-svg{width:100%;height:auto;max-height:190px}
.ov2323-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2323-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2323-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2323-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2323-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2323-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2323-f{fill:var(--primary)}
.ov2323-p{transform-box:fill-box;transform-origin:center;animation:ov2323-pulse 1.6s ease-in-out infinite}
.ov2323-m{animation:ov2323-mv 2s ease-in-out infinite}
.ov2323-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2323-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2323-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2323-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2323-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2323-s0{animation-name:ov2323-k0}
@keyframes ov2323-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2323-s1{animation-name:ov2323-k1}
@keyframes ov2323-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2323-s2{animation-name:ov2323-k2}
@media (prefers-reduced-motion: reduce){.ov2323-s{animation:none!important;opacity:0}.ov2323-s2{animation:none!important;opacity:1}.ov2323-m,.ov2323-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2323" role="img" aria-label="Find Minimum Time to Finish All Jobs II: sort jobs and worker speeds, pair them in order, and the answer is the largest ceiling of job over speed">
      <style>{css}</style>
      <div className="ov2323-title">Find Minimum Time to Finish All Jobs II</div>
      <div className="ov2323-stage">
        <div className="ov2323-s ov2323-s0">
          <svg viewBox="0 0 340 170" className="ov2323-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2323-b"/><text x="82.0" y="75.0" className="ov2323-t">8</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2323-b"/><text x="132.0" y="75.0" className="ov2323-t">3</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2323-b"/><text x="182.0" y="75.0" className="ov2323-t">6</text><rect x="60" y="100" width="44" height="40" rx="6" className="ov2323-b"/><text x="82.0" y="125.0" className="ov2323-t">2</text><rect x="110" y="100" width="44" height="40" rx="6" className="ov2323-b"/><text x="132.0" y="125.0" className="ov2323-t">4</text><rect x="160" y="100" width="44" height="40" rx="6" className="ov2323-b"/><text x="182.0" y="125.0" className="ov2323-t">1</text></svg>
          <div className="ov2323-cap">Jobs 8 3 6 and speeds 2 4 1 (unsorted)</div>
        </div>
        <div className="ov2323-s ov2323-s1">
          <svg viewBox="0 0 340 170" className="ov2323-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2323-b"/><text x="82.0" y="75.0" className="ov2323-t">3</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2323-b"/><text x="132.0" y="75.0" className="ov2323-t">6</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2323-b"/><text x="182.0" y="75.0" className="ov2323-t">8</text><rect x="60" y="100" width="44" height="40" rx="6" className="ov2323-b"/><text x="82.0" y="125.0" className="ov2323-t">1</text><rect x="110" y="100" width="44" height="40" rx="6" className="ov2323-b"/><text x="132.0" y="125.0" className="ov2323-t">2</text><rect x="160" y="100" width="44" height="40" rx="6" className="ov2323-b"/><text x="182.0" y="125.0" className="ov2323-t">4</text><text x="170" y="160" className="ov2323-d">pairs: 3/1, 6/2, 8/4</text></svg>
          <div className="ov2323-cap">Sort both: jobs 3 6 8, speeds 1 2 4 and pair them in order</div>
        </div>
        <div className="ov2323-s ov2323-s2">
          <svg viewBox="0 0 340 170" className="ov2323-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2323-h"/><text x="82.0" y="75.0" className="ov2323-t">3</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2323-h"/><text x="132.0" y="75.0" className="ov2323-t">3</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2323-b"/><text x="182.0" y="75.0" className="ov2323-t">2</text><text x="170" y="160" className="ov2323-t">answer 3</text></svg>
          <div className="ov2323-cap">Times: 3, 3, 2; the largest is 3 (ceil of job over speed)</div>
        </div>
      </div>
      <div className="ov2323-goal">Goal: sort jobs and worker speeds, pair them in order, and the answer is the largest ceiling of job over speed</div>
    </div>
  )
}
