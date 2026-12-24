const css = `
.ov2350{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2350-title{font-size:0.9rem;color:var(--text-dim)}
.ov2350-stage{display:grid}
.ov2350-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2350-svg{width:100%;height:auto;max-height:190px}
.ov2350-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2350-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2350-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2350-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2350-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2350-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2350-f{fill:var(--primary)}
.ov2350-p{transform-box:fill-box;transform-origin:center;animation:ov2350-pulse 1.6s ease-in-out infinite}
.ov2350-m{animation:ov2350-mv 2s ease-in-out infinite}
.ov2350-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2350-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2350-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2350-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2350-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2350-s0{animation-name:ov2350-k0}
@keyframes ov2350-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2350-s1{animation-name:ov2350-k1}
@keyframes ov2350-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2350-s2{animation-name:ov2350-k2}
@media (prefers-reduced-motion: reduce){.ov2350-s{animation:none!important;opacity:0}.ov2350-s2{animation:none!important;opacity:1}.ov2350-m,.ov2350-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2350" role="img" aria-label="Shortest Impossible Sequence of Rolls: cut the rolls into blocks that each hold every face; the first face missing from the last block gives the answer">
      <style>{css}</style>
      <div className="ov2350-title">Shortest Impossible Sequence of Rolls</div>
      <div className="ov2350-stage">
        <div className="ov2350-s ov2350-s0">
          <svg viewBox="0 0 340 170" className="ov2350-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2350-b"/><text x="37.0" y="75.0" className="ov2350-t">1</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2350-b"/><text x="77.0" y="75.0" className="ov2350-t">1</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2350-b"/><text x="117.0" y="75.0" className="ov2350-t">2</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2350-b"/><text x="157.0" y="75.0" className="ov2350-t">3</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2350-b"/><text x="197.0" y="75.0" className="ov2350-t">1</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2350-b"/><text x="237.0" y="75.0" className="ov2350-t">3</text><rect x="260" y="50" width="34" height="40" rx="6" className="ov2350-b"/><text x="277.0" y="75.0" className="ov2350-t">2</text><rect x="300" y="50" width="34" height="40" rx="6" className="ov2350-b"/><text x="317.0" y="75.0" className="ov2350-t">1</text></svg>
          <div className="ov2350-cap">Rolls 1 1 2 3 1 3 2 1 with faces 1, 2, 3</div>
        </div>
        <div className="ov2350-s ov2350-s1">
          <svg viewBox="0 0 340 170" className="ov2350-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2350-h"/><text x="37.0" y="75.0" className="ov2350-t">1</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2350-h"/><text x="77.0" y="75.0" className="ov2350-t">1</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2350-h"/><text x="117.0" y="75.0" className="ov2350-t">2</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2350-h"/><text x="157.0" y="75.0" className="ov2350-t">3</text><text x="170" y="130" className="ov2350-d">block 1 complete</text></svg>
          <div className="ov2350-cap">Block 1 covers 1, 2, 3 when it reaches the 3 at index 3</div>
        </div>
        <div className="ov2350-s ov2350-s2">
          <svg viewBox="0 0 340 170" className="ov2350-svg" role="presentation"><rect x="20" y="100" width="34" height="40" rx="6" className="ov2350-b"/><text x="37.0" y="125.0" className="ov2350-t">1</text><rect x="60" y="100" width="34" height="40" rx="6" className="ov2350-h"/><text x="77.0" y="125.0" className="ov2350-t">3</text><rect x="100" y="100" width="34" height="40" rx="6" className="ov2350-h"/><text x="117.0" y="125.0" className="ov2350-t">2</text><rect x="140" y="100" width="34" height="40" rx="6" className="ov2350-h"/><text x="157.0" y="125.0" className="ov2350-t">1</text><text x="170" y="160" className="ov2350-t">answer: 4 (the length of the impossible sequence)</text></svg>
          <div className="ov2350-cap">Block 2 covers 1, 3, 2 and ends; face 1 is in the rest, so length 2 fails</div>
        </div>
      </div>
      <div className="ov2350-goal">Goal: cut the rolls into blocks that each hold every face; the first face missing from the last block gives the answer</div>
    </div>
  )
}
