const css = `
.ov2448{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2448-title{font-size:0.9rem;color:var(--text-dim)}
.ov2448-stage{display:grid}
.ov2448-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2448-svg{width:100%;height:auto;max-height:190px}
.ov2448-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2448-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2448-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2448-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2448-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2448-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2448-f{fill:var(--primary)}
.ov2448-p{transform-box:fill-box;transform-origin:center;animation:ov2448-pulse 1.6s ease-in-out infinite}
.ov2448-m{animation:ov2448-mv 2s ease-in-out infinite}
.ov2448-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2448-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2448-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2448-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2448-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2448-s0{animation-name:ov2448-k0}
@keyframes ov2448-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2448-s1{animation-name:ov2448-k1}
@keyframes ov2448-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2448-s2{animation-name:ov2448-k2}
@media (prefers-reduced-motion: reduce){.ov2448-s{animation:none!important;opacity:0}.ov2448-s2{animation:none!important;opacity:1}.ov2448-m,.ov2448-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2448" role="img" aria-label="Minimum Cost to Make Array Equal: each change costs its weight per step, so the best target is the weighted median: sort by value and stop where half the total cost is reached">
      <style>{css}</style>
      <div className="ov2448-title">Minimum Cost to Make Array Equal</div>
      <div className="ov2448-stage">
        <div className="ov2448-s ov2448-s0">
          <svg viewBox="0 0 340 170" className="ov2448-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2448-b"/><text x="112.0" y="75.0" className="ov2448-t">1 (2)</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2448-b"/><text x="182.0" y="75.0" className="ov2448-t">3 (1)</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2448-b"/><text x="252.0" y="75.0" className="ov2448-t">5 (3)</text></svg>
          <div className="ov2448-cap">Values 1 3 5 with costs 2 1 3: weights total 6</div>
        </div>
        <div className="ov2448-s ov2448-s1">
          <svg viewBox="0 0 340 170" className="ov2448-svg" role="presentation"><rect x="80" y="130" width="60" height="20" rx="3" className="ov2448-h"/><text x="110.0" y="125" className="ov2448-d">2</text><text x="110.0" y="164" className="ov2448-d">1</text><rect x="152" y="140" width="60" height="10" rx="3" className="ov2448-b"/><text x="182.0" y="135" className="ov2448-d">1</text><text x="182.0" y="164" className="ov2448-d">3</text><rect x="224" y="120" width="60" height="30" rx="3" className="ov2448-b"/><text x="254.0" y="115" className="ov2448-d">3</text><text x="254.0" y="164" className="ov2448-d">5</text><line x1="74" y1="150" x2="296" y2="150" className="ov2448-l"/></svg>
          <div className="ov2448-cap">Sorted by value; running weight 2, then 3, half of 6 is 3</div>
        </div>
        <div className="ov2448-s ov2448-s2">
          <svg viewBox="0 0 340 170" className="ov2448-svg" role="presentation"><rect x="130" y="110" width="84" height="40" rx="6" className="ov2448-a"/><text x="172.0" y="135.0" className="ov2448-t">target 5</text><text x="170" y="160" className="ov2448-t">answer</text></svg>
          <div className="ov2448-cap">Weighted median is 5 after running weight reaches half: cost computed from it</div>
        </div>
      </div>
      <div className="ov2448-goal">Goal: each change costs its weight per step, so the best target is the weighted median: sort by value and stop where half the total cost is reached</div>
    </div>
  )
}
