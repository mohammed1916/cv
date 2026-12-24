const css = `
.ov2337{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2337-title{font-size:0.9rem;color:var(--text-dim)}
.ov2337-stage{display:grid}
.ov2337-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2337-svg{width:100%;height:auto;max-height:190px}
.ov2337-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2337-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2337-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2337-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2337-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2337-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2337-f{fill:var(--primary)}
.ov2337-p{transform-box:fill-box;transform-origin:center;animation:ov2337-pulse 1.6s ease-in-out infinite}
.ov2337-m{animation:ov2337-mv 2s ease-in-out infinite}
.ov2337-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2337-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2337-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2337-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2337-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2337-s0{animation-name:ov2337-k0}
@keyframes ov2337-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2337-s1{animation-name:ov2337-k1}
@keyframes ov2337-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2337-s2{animation-name:ov2337-k2}
@media (prefers-reduced-motion: reduce){.ov2337-s{animation:none!important;opacity:0}.ov2337-s2{animation:none!important;opacity:1}.ov2337-m,.ov2337-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2337" role="img" aria-label="Move Pieces to Obtain a String: match the pieces of both strings in order; an L may only move left and an R may only move right">
      <style>{css}</style>
      <div className="ov2337-title">Move Pieces to Obtain a String</div>
      <div className="ov2337-stage">
        <div className="ov2337-s ov2337-s0">
          <svg viewBox="0 0 340 170" className="ov2337-svg" role="presentation"><rect x="20" y="50" width="28" height="40" rx="6" className="ov2337-b"/><text x="34.0" y="75.0" className="ov2337-t">_</text><rect x="54" y="50" width="28" height="40" rx="6" className="ov2337-b"/><text x="68.0" y="75.0" className="ov2337-t">L</text><rect x="88" y="50" width="28" height="40" rx="6" className="ov2337-b"/><text x="102.0" y="75.0" className="ov2337-t">_</text><rect x="122" y="50" width="28" height="40" rx="6" className="ov2337-b"/><text x="136.0" y="75.0" className="ov2337-t">R</text><rect x="156" y="50" width="28" height="40" rx="6" className="ov2337-b"/><text x="170.0" y="75.0" className="ov2337-t">_</text><rect x="20" y="100" width="28" height="40" rx="6" className="ov2337-b"/><text x="34.0" y="125.0" className="ov2337-t">L</text><rect x="54" y="100" width="28" height="40" rx="6" className="ov2337-b"/><text x="68.0" y="125.0" className="ov2337-t">_</text><rect x="88" y="100" width="28" height="40" rx="6" className="ov2337-b"/><text x="102.0" y="125.0" className="ov2337-t">_</text><rect x="122" y="100" width="28" height="40" rx="6" className="ov2337-b"/><text x="136.0" y="125.0" className="ov2337-t">R</text><rect x="156" y="100" width="28" height="40" rx="6" className="ov2337-b"/><text x="170.0" y="125.0" className="ov2337-t">_</text></svg>
          <div className="ov2337-cap">Start _L_R_ and target L__R_</div>
        </div>
        <div className="ov2337-s ov2337-s1">
          <svg viewBox="0 0 340 170" className="ov2337-svg" role="presentation"><rect x="20" y="50" width="28" height="40" rx="6" className="ov2337-b"/><text x="34.0" y="75.0" className="ov2337-t">_</text><rect x="54" y="50" width="28" height="40" rx="6" className="ov2337-h"/><text x="68.0" y="75.0" className="ov2337-t">L</text><rect x="88" y="50" width="28" height="40" rx="6" className="ov2337-b"/><text x="102.0" y="75.0" className="ov2337-t">_</text><rect x="122" y="50" width="28" height="40" rx="6" className="ov2337-h"/><text x="136.0" y="75.0" className="ov2337-t">R</text><rect x="156" y="50" width="28" height="40" rx="6" className="ov2337-b"/><text x="170.0" y="75.0" className="ov2337-t">_</text><text x="170" y="150" className="ov2337-d">L moves left, R fixed</text></svg>
          <div className="ov2337-cap">Pieces in order: the L moves left from 1 to 0, the R stays at 3</div>
        </div>
        <div className="ov2337-s ov2337-s2">
          <svg viewBox="0 0 340 170" className="ov2337-svg" role="presentation"><rect x="20" y="100" width="28" height="40" rx="6" className="ov2337-h"/><text x="34.0" y="125.0" className="ov2337-t">L</text><rect x="54" y="100" width="28" height="40" rx="6" className="ov2337-b"/><text x="68.0" y="125.0" className="ov2337-t">_</text><rect x="88" y="100" width="28" height="40" rx="6" className="ov2337-b"/><text x="102.0" y="125.0" className="ov2337-t">_</text><rect x="122" y="100" width="28" height="40" rx="6" className="ov2337-h"/><text x="136.0" y="125.0" className="ov2337-t">R</text><rect x="156" y="100" width="28" height="40" rx="6" className="ov2337-b"/><text x="170.0" y="125.0" className="ov2337-t">_</text><text x="170" y="160" className="ov2337-t">answer true</text></svg>
          <div className="ov2337-cap">Every piece moves in its allowed direction, so the answer is true</div>
        </div>
      </div>
      <div className="ov2337-goal">Goal: match the pieces of both strings in order; an L may only move left and an R may only move right</div>
    </div>
  )
}
