const css = `
.ov2344{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2344-title{font-size:0.9rem;color:var(--text-dim)}
.ov2344-stage{display:grid}
.ov2344-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2344-svg{width:100%;height:auto;max-height:190px}
.ov2344-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2344-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2344-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2344-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2344-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2344-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2344-f{fill:var(--primary)}
.ov2344-p{transform-box:fill-box;transform-origin:center;animation:ov2344-pulse 1.6s ease-in-out infinite}
.ov2344-m{animation:ov2344-mv 2s ease-in-out infinite}
.ov2344-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2344-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2344-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2344-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2344-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2344-s0{animation-name:ov2344-k0}
@keyframes ov2344-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2344-s1{animation-name:ov2344-k1}
@keyframes ov2344-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2344-s2{animation-name:ov2344-k2}
@media (prefers-reduced-motion: reduce){.ov2344-s{animation:none!important;opacity:0}.ov2344-s2{animation:none!important;opacity:1}.ov2344-m,.ov2344-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2344" role="img" aria-label="Minimum Deletions to Make Array Divisible: the kept value must divide the gcd of the targets; delete every smaller value before it">
      <style>{css}</style>
      <div className="ov2344-title">Minimum Deletions to Make Array Divisible</div>
      <div className="ov2344-stage">
        <div className="ov2344-s ov2344-s0">
          <svg viewBox="0 0 340 170" className="ov2344-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2344-b"/><text x="87.0" y="75.0" className="ov2344-t">2</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2344-b"/><text x="147.0" y="75.0" className="ov2344-t">3</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2344-b"/><text x="207.0" y="75.0" className="ov2344-t">5</text><rect x="240" y="50" width="54" height="40" rx="6" className="ov2344-b"/><text x="267.0" y="75.0" className="ov2344-t">6</text><rect x="160" y="100" width="54" height="40" rx="6" className="ov2344-h"/><text x="187.0" y="125.0" className="ov2344-t">g 3</text></svg>
          <div className="ov2344-cap">Values 2 3 5 6 and targets 9, 15 whose gcd is 3</div>
        </div>
        <div className="ov2344-s ov2344-s1">
          <svg viewBox="0 0 340 170" className="ov2344-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2344-f"/><text x="87.0" y="75.0" className="ov2344-t">2</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2344-h"/><text x="147.0" y="75.0" className="ov2344-t">3</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2344-b"/><text x="207.0" y="75.0" className="ov2344-t">5</text><rect x="240" y="50" width="54" height="40" rx="6" className="ov2344-b"/><text x="267.0" y="75.0" className="ov2344-t">6</text></svg>
          <div className="ov2344-cap">Smallest value dividing 3 is 3: the 2 is below it and must go</div>
        </div>
        <div className="ov2344-s ov2344-s2">
          <svg viewBox="0 0 340 170" className="ov2344-svg" role="presentation"><text x="170" y="150" className="ov2344-t">1 deletion</text></svg>
          <div className="ov2344-cap">Delete one value: the answer is 1 deletion</div>
        </div>
      </div>
      <div className="ov2344-goal">Goal: the kept value must divide the gcd of the targets; delete every smaller value before it</div>
    </div>
  )
}
