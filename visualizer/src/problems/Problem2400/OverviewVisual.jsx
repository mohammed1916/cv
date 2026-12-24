const css = `
.ov2400{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2400-title{font-size:0.9rem;color:var(--text-dim)}
.ov2400-stage{display:grid}
.ov2400-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2400-svg{width:100%;height:auto;max-height:190px}
.ov2400-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2400-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2400-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2400-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2400-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2400-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2400-f{fill:var(--primary)}
.ov2400-p{transform-box:fill-box;transform-origin:center;animation:ov2400-pulse 1.6s ease-in-out infinite}
.ov2400-m{animation:ov2400-mv 2s ease-in-out infinite}
.ov2400-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2400-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2400-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2400-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2400-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2400-s0{animation-name:ov2400-k0}
@keyframes ov2400-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2400-s1{animation-name:ov2400-k1}
@keyframes ov2400-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2400-s2{animation-name:ov2400-k2}
@media (prefers-reduced-motion: reduce){.ov2400-s{animation:none!important;opacity:0}.ov2400-s2{animation:none!important;opacity:1}.ov2400-m,.ov2400-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2400" role="img" aria-label="Number of Ways to Reach a Position After Exactly k Steps: track how many step sequences reach each displacement after every step, keeping only displacements within reach">
      <style>{css}</style>
      <div className="ov2400-title">Number of Ways to Reach a Position After Exactly k Steps</div>
      <div className="ov2400-stage">
        <div className="ov2400-s ov2400-s0">
          <svg viewBox="0 0 340 170" className="ov2400-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="39.0" y="75.0" className="ov2400-t">-3</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="83.0" y="75.0" className="ov2400-t">-2</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="127.0" y="75.0" className="ov2400-t">-1</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2400-h"/><text x="171.0" y="75.0" className="ov2400-t">0</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="215.0" y="75.0" className="ov2400-t">1</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="259.0" y="75.0" className="ov2400-t">2</text><rect x="284" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="303.0" y="75.0" className="ov2400-t">3</text></svg>
          <div className="ov2400-cap">Start at 0 on a line with 3 steps: each step moves left or right</div>
        </div>
        <div className="ov2400-s ov2400-s1">
          <svg viewBox="0 0 340 170" className="ov2400-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="39.0" y="75.0" className="ov2400-t">-3</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="83.0" y="75.0" className="ov2400-t">-2</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2400-h"/><text x="127.0" y="75.0" className="ov2400-t">-1</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="171.0" y="75.0" className="ov2400-t">0</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2400-h"/><text x="215.0" y="75.0" className="ov2400-t">1</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="259.0" y="75.0" className="ov2400-t">2</text><rect x="284" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="303.0" y="75.0" className="ov2400-t">3</text></svg>
          <div className="ov2400-cap">After one step: positions 1 and -1 each have one way</div>
        </div>
        <div className="ov2400-s ov2400-s2">
          <svg viewBox="0 0 340 170" className="ov2400-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2400-h"/><text x="39.0" y="75.0" className="ov2400-t">-3</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="83.0" y="75.0" className="ov2400-t">-2</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="127.0" y="75.0" className="ov2400-t">-1</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="171.0" y="75.0" className="ov2400-t">0</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="215.0" y="75.0" className="ov2400-t">1</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2400-b"/><text x="259.0" y="75.0" className="ov2400-t">2</text><rect x="284" y="50" width="38" height="40" rx="6" className="ov2400-h"/><text x="303.0" y="75.0" className="ov2400-t">3</text><text x="170" y="150" className="ov2400-t">count per position</text></svg>
          <div className="ov2400-cap">After 3 steps the count for each reachable position adds up</div>
        </div>
      </div>
      <div className="ov2400-goal">Goal: track how many step sequences reach each displacement after every step, keeping only displacements within reach</div>
    </div>
  )
}
