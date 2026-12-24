const css = `
.ov2478{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2478-title{font-size:0.9rem;color:var(--text-dim)}
.ov2478-stage{display:grid}
.ov2478-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2478-svg{width:100%;height:auto;max-height:190px}
.ov2478-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2478-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2478-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2478-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2478-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2478-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2478-f{fill:var(--primary)}
.ov2478-p{transform-box:fill-box;transform-origin:center;animation:ov2478-pulse 1.6s ease-in-out infinite}
.ov2478-m{animation:ov2478-mv 2s ease-in-out infinite}
.ov2478-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2478-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2478-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2478-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2478-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2478-s0{animation-name:ov2478-k0}
@keyframes ov2478-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2478-s1{animation-name:ov2478-k1}
@keyframes ov2478-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2478-s2{animation-name:ov2478-k2}
@media (prefers-reduced-motion: reduce){.ov2478-s{animation:none!important;opacity:0}.ov2478-s2{animation:none!important;opacity:1}.ov2478-m,.ov2478-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2478" role="img" aria-label="Number of Beautiful Partitions: count ways to split the digits into k pieces, tracking valid cut points in a table over end position and piece count">
      <style>{css}</style>
      <div className="ov2478-title">Number of Beautiful Partitions</div>
      <div className="ov2478-stage">
        <div className="ov2478-s ov2478-s0">
          <svg viewBox="0 0 340 170" className="ov2478-svg" role="presentation"><rect x="50" y="50" width="50" height="40" rx="6" className="ov2478-b"/><text x="75.0" y="75.0" className="ov2478-t">2</text><rect x="106" y="50" width="50" height="40" rx="6" className="ov2478-b"/><text x="131.0" y="75.0" className="ov2478-t">3</text><rect x="162" y="50" width="50" height="40" rx="6" className="ov2478-b"/><text x="187.0" y="75.0" className="ov2478-t">5</text><rect x="218" y="50" width="50" height="40" rx="6" className="ov2478-b"/><text x="243.0" y="75.0" className="ov2478-t">7</text><rect x="274" y="50" width="50" height="40" rx="6" className="ov2478-b"/><text x="299.0" y="75.0" className="ov2478-t">4</text></svg>
          <div className="ov2478-cap">Digits split into pieces; each piece starts with a prime digit and ends with a non-prime</div>
        </div>
        <div className="ov2478-s ov2478-s1">
          <svg viewBox="0 0 340 170" className="ov2478-svg" role="presentation"><rect x="50" y="50" width="50" height="40" rx="6" className="ov2478-h"/><text x="75.0" y="75.0" className="ov2478-t">2</text><rect x="106" y="50" width="50" height="40" rx="6" className="ov2478-h"/><text x="131.0" y="75.0" className="ov2478-t">3</text><rect x="162" y="50" width="50" height="40" rx="6" className="ov2478-h"/><text x="187.0" y="75.0" className="ov2478-t">5</text><text x="170" y="140" className="ov2478-d">valid cut points</text></svg>
          <div className="ov2478-cap">Cut after a non-prime digit so the next piece can start with a prime</div>
        </div>
        <div className="ov2478-s ov2478-s2">
          <svg viewBox="0 0 340 170" className="ov2478-svg" role="presentation"><text x="170" y="160" className="ov2478-t">answer from table</text></svg>
          <div className="ov2478-cap">Table counts pieces by end position; the last cell is the answer</div>
        </div>
      </div>
      <div className="ov2478-goal">Goal: count ways to split the digits into k pieces, tracking valid cut points in a table over end position and piece count</div>
    </div>
  )
}
