const css = `
.ov2302{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2302-title{font-size:0.9rem;color:var(--text-dim)}
.ov2302-stage{display:grid}
.ov2302-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2302-svg{width:100%;height:auto;max-height:190px}
.ov2302-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2302-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2302-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2302-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2302-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2302-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2302-f{fill:var(--primary)}
.ov2302-p{transform-box:fill-box;transform-origin:center;animation:ov2302-pulse 1.6s ease-in-out infinite}
.ov2302-m{animation:ov2302-mv 2s ease-in-out infinite}
.ov2302-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2302-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2302-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2302-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2302-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2302-s0{animation-name:ov2302-k0}
@keyframes ov2302-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2302-s1{animation-name:ov2302-k1}
@keyframes ov2302-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2302-s2{animation-name:ov2302-k2}
@media (prefers-reduced-motion: reduce){.ov2302-s{animation:none!important;opacity:0}.ov2302-s2{animation:none!important;opacity:1}.ov2302-m,.ov2302-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2302" role="img" aria-label="Count Subarrays With Score Less Than K: a window grows while the score (sum times length) stays below k, and shrinks from the left when it does not">
      <style>{css}</style>
      <div className="ov2302-title">Count Subarrays With Score Less Than K</div>
      <div className="ov2302-stage">
        <div className="ov2302-s ov2302-s0">
          <svg viewBox="0 0 340 170" className="ov2302-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2302-b"/><text x="45.0" y="75.0" className="ov2302-t">2</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2302-b"/><text x="101.0" y="75.0" className="ov2302-t">1</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2302-b"/><text x="157.0" y="75.0" className="ov2302-t">4</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2302-b"/><text x="213.0" y="75.0" className="ov2302-t">3</text></svg>
          <div className="ov2302-cap">Score of a subarray = sum times length; k = 15</div>
        </div>
        <div className="ov2302-s ov2302-s1">
          <svg viewBox="0 0 340 170" className="ov2302-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2302-h"/><text x="45.0" y="75.0" className="ov2302-t">2</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2302-h"/><text x="101.0" y="75.0" className="ov2302-t">1</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2302-b"/><text x="157.0" y="75.0" className="ov2302-t">4</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2302-b"/><text x="213.0" y="75.0" className="ov2302-t">3</text><text x="170" y="120" className="ov2302-d">score 6 counts</text></svg>
          <div className="ov2302-cap">Window [2,1]: sum 3 times length 2 = 6, below 15, so it counts</div>
        </div>
        <div className="ov2302-s ov2302-s2">
          <svg viewBox="0 0 340 170" className="ov2302-svg" role="presentation"><rect x="20" y="50" width="50" height="40" rx="6" className="ov2302-b"/><text x="45.0" y="75.0" className="ov2302-t">2</text><rect x="76" y="50" width="50" height="40" rx="6" className="ov2302-h"/><text x="101.0" y="75.0" className="ov2302-t">1</text><rect x="132" y="50" width="50" height="40" rx="6" className="ov2302-h"/><text x="157.0" y="75.0" className="ov2302-t">4</text><rect x="188" y="50" width="50" height="40" rx="6" className="ov2302-b"/><text x="213.0" y="75.0" className="ov2302-t">3</text><text x="170" y="120" className="ov2302-d">score 15 is not below k</text></svg>
          <div className="ov2302-cap">Window [2,1,4]: sum 7 times 3 = 21 is too big, shrink from the left</div>
        </div>
      </div>
      <div className="ov2302-goal">Goal: a window grows while the score (sum times length) stays below k, and shrinks from the left when it does not</div>
    </div>
  )
}
