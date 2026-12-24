const css = `
.ov2419{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2419-title{font-size:0.9rem;color:var(--text-dim)}
.ov2419-stage{display:grid}
.ov2419-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2419-svg{width:100%;height:auto;max-height:190px}
.ov2419-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2419-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2419-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2419-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2419-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2419-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2419-f{fill:var(--primary)}
.ov2419-p{transform-box:fill-box;transform-origin:center;animation:ov2419-pulse 1.6s ease-in-out infinite}
.ov2419-m{animation:ov2419-mv 2s ease-in-out infinite}
.ov2419-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2419-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2419-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2419-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2419-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2419-s0{animation-name:ov2419-k0}
@keyframes ov2419-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2419-s1{animation-name:ov2419-k1}
@keyframes ov2419-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2419-s2{animation-name:ov2419-k2}
@media (prefers-reduced-motion: reduce){.ov2419-s{animation:none!important;opacity:0}.ov2419-s2{animation:none!important;opacity:1}.ov2419-m,.ov2419-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2419" role="img" aria-label="Longest Subarray With Maximum Bitwise AND: the maximum AND is the largest value, and the answer is the longest run of that value">
      <style>{css}</style>
      <div className="ov2419-title">Longest Subarray With Maximum Bitwise AND</div>
      <div className="ov2419-stage">
        <div className="ov2419-s ov2419-s0">
          <svg viewBox="0 0 340 170" className="ov2419-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="65.0" y="75.0" className="ov2419-t">3</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="121.0" y="75.0" className="ov2419-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="177.0" y="75.0" className="ov2419-t">2</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="233.0" y="75.0" className="ov2419-t">2</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="289.0" y="75.0" className="ov2419-t">1</text></svg>
          <div className="ov2419-cap">Values 3 2 2 2 1: the largest value is 3</div>
        </div>
        <div className="ov2419-s ov2419-s1">
          <svg viewBox="0 0 340 170" className="ov2419-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2419-h"/><text x="65.0" y="75.0" className="ov2419-t">3</text><text x="170" y="130" className="ov2419-d">max AND = 3</text></svg>
          <div className="ov2419-cap">Runs of the maximum value 3: only one, length 1</div>
        </div>
        <div className="ov2419-s ov2419-s2">
          <svg viewBox="0 0 340 170" className="ov2419-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2419-h"/><text x="65.0" y="75.0" className="ov2419-t">3</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="121.0" y="75.0" className="ov2419-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="177.0" y="75.0" className="ov2419-t">2</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="233.0" y="75.0" className="ov2419-t">2</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2419-b"/><text x="289.0" y="75.0" className="ov2419-t">1</text><text x="170" y="160" className="ov2419-t">answer 1</text></svg>
          <div className="ov2419-cap">Longest run of 2s has length 3 but AND would drop; answer 1 (run of 3s)</div>
        </div>
      </div>
      <div className="ov2419-goal">Goal: the maximum AND is the largest value, and the answer is the longest run of that value</div>
    </div>
  )
}
