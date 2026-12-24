const css = `
.ov2318{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2318-title{font-size:0.9rem;color:var(--text-dim)}
.ov2318-stage{display:grid}
.ov2318-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2318-svg{width:100%;height:auto;max-height:190px}
.ov2318-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2318-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2318-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2318-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2318-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2318-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2318-f{fill:var(--primary)}
.ov2318-p{transform-box:fill-box;transform-origin:center;animation:ov2318-pulse 1.6s ease-in-out infinite}
.ov2318-m{animation:ov2318-mv 2s ease-in-out infinite}
.ov2318-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2318-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2318-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2318-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2318-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2318-s0{animation-name:ov2318-k0}
@keyframes ov2318-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2318-s1{animation-name:ov2318-k1}
@keyframes ov2318-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2318-s2{animation-name:ov2318-k2}
@media (prefers-reduced-motion: reduce){.ov2318-s{animation:none!important;opacity:0}.ov2318-s2{animation:none!important;opacity:1}.ov2318-m,.ov2318-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2318" role="img" aria-label="Number of Distinct Roll Sequences: a dice sequence is valid when adjacent rolls are coprime and no roll repeats within a two-roll gap; count by last two rolls">
      <style>{css}</style>
      <div className="ov2318-title">Number of Distinct Roll Sequences</div>
      <div className="ov2318-stage">
        <div className="ov2318-s ov2318-s0">
          <svg viewBox="0 0 340 170" className="ov2318-svg" role="presentation"><rect x="10" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="32.0" y="75.0" className="ov2318-t">1</text><rect x="60" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="82.0" y="75.0" className="ov2318-t">2</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="132.0" y="75.0" className="ov2318-t">3</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="182.0" y="75.0" className="ov2318-t">4</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="232.0" y="75.0" className="ov2318-t">5</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="282.0" y="75.0" className="ov2318-t">6</text></svg>
          <div className="ov2318-cap">Each roll is a face 1 to 6; the next face must be coprime with the last</div>
        </div>
        <div className="ov2318-s ov2318-s1">
          <svg viewBox="0 0 340 170" className="ov2318-svg" role="presentation"><rect x="10" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="32.0" y="75.0" className="ov2318-t">1</text><rect x="60" y="50" width="44" height="40" rx="6" className="ov2318-h"/><text x="82.0" y="75.0" className="ov2318-t">2</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2318-h"/><text x="132.0" y="75.0" className="ov2318-t">3</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="182.0" y="75.0" className="ov2318-t">4</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2318-h"/><text x="232.0" y="75.0" className="ov2318-t">5</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2318-b"/><text x="282.0" y="75.0" className="ov2318-t">6</text></svg>
          <div className="ov2318-cap">From 2: gcd 2 with 4, 6 is not coprime, so 1, 3 and 5 are candidates</div>
        </div>
        <div className="ov2318-s ov2318-s2">
          <svg viewBox="0 0 340 170" className="ov2318-svg" role="presentation"><text x="170" y="60" className="ov2318-t">dp over (last, previous)</text><text x="170" y="110" className="ov2318-d">answer is the sum of all states</text></svg>
          <div className="ov2318-cap">Track counts per last two rolls, so repeats are blocked for two steps</div>
        </div>
      </div>
      <div className="ov2318-goal">Goal: a dice sequence is valid when adjacent rolls are coprime and no roll repeats within a two-roll gap; count by last two rolls</div>
    </div>
  )
}
