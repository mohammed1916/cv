const css = `
.ov2459{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2459-title{font-size:0.9rem;color:var(--text-dim)}
.ov2459-stage{display:grid}
.ov2459-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2459-svg{width:100%;height:auto;max-height:190px}
.ov2459-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2459-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2459-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2459-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2459-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2459-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2459-f{fill:var(--primary)}
.ov2459-p{transform-box:fill-box;transform-origin:center;animation:ov2459-pulse 1.6s ease-in-out infinite}
.ov2459-m{animation:ov2459-mv 2s ease-in-out infinite}
.ov2459-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2459-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2459-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2459-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2459-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2459-s0{animation-name:ov2459-k0}
@keyframes ov2459-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2459-s1{animation-name:ov2459-k1}
@keyframes ov2459-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2459-s2{animation-name:ov2459-k2}
@media (prefers-reduced-motion: reduce){.ov2459-s{animation:none!important;opacity:0}.ov2459-s2{animation:none!important;opacity:1}.ov2459-m,.ov2459-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2459" role="img" aria-label="Sort Array by Moving Items to Empty Space: split the moves into cycles of the target mapping: a cycle holding the empty slot costs its length minus one, any other costs its length plus one">
      <style>{css}</style>
      <div className="ov2459-title">Sort Array by Moving Items to Empty Space</div>
      <div className="ov2459-stage">
        <div className="ov2459-s ov2459-s0">
          <svg viewBox="0 0 340 170" className="ov2459-svg" role="presentation"><rect x="30" y="50" width="54" height="40" rx="6" className="ov2459-b"/><text x="57.0" y="75.0" className="ov2459-t">4</text><text x="57.0" y="106" className="ov2459-d">0</text><rect x="90" y="50" width="54" height="40" rx="6" className="ov2459-b"/><text x="117.0" y="75.0" className="ov2459-t">2</text><text x="117.0" y="106" className="ov2459-d">1</text><rect x="150" y="50" width="54" height="40" rx="6" className="ov2459-b"/><text x="177.0" y="75.0" className="ov2459-t">0</text><text x="177.0" y="106" className="ov2459-d">2</text><rect x="210" y="50" width="54" height="40" rx="6" className="ov2459-b"/><text x="237.0" y="75.0" className="ov2459-t">1</text><text x="237.0" y="106" className="ov2459-d">3</text><rect x="270" y="50" width="54" height="40" rx="6" className="ov2459-b"/><text x="297.0" y="75.0" className="ov2459-t">3</text><text x="297.0" y="106" className="ov2459-d">4</text></svg>
          <div className="ov2459-cap">Array 4 2 0 1 3 with 0 as the empty slot</div>
        </div>
        <div className="ov2459-s ov2459-s1">
          <svg viewBox="0 0 340 170" className="ov2459-svg" role="presentation"><rect x="30" y="50" width="54" height="40" rx="6" className="ov2459-b"/><text x="57.0" y="75.0" className="ov2459-t">4</text><rect x="90" y="50" width="54" height="40" rx="6" className="ov2459-b"/><text x="117.0" y="75.0" className="ov2459-t">2</text><rect x="150" y="50" width="54" height="40" rx="6" className="ov2459-h"/><text x="177.0" y="75.0" className="ov2459-t">0</text><rect x="210" y="50" width="54" height="40" rx="6" className="ov2459-h"/><text x="237.0" y="75.0" className="ov2459-t">1</text><rect x="270" y="50" width="54" height="40" rx="6" className="ov2459-h"/><text x="297.0" y="75.0" className="ov2459-t">3</text></svg>
          <div className="ov2459-cap">Target position of each value gives a cycle: 4 to 4, 2 to 2 ... 1 and 3 form a cycle</div>
        </div>
        <div className="ov2459-s ov2459-s2">
          <svg viewBox="0 0 340 170" className="ov2459-svg" role="presentation"><rect x="30" y="100" width="54" height="40" rx="6" className="ov2459-a"/><text x="57.0" y="125.0" className="ov2459-t">0</text><rect x="90" y="100" width="54" height="40" rx="6" className="ov2459-a"/><text x="117.0" y="125.0" className="ov2459-t">1</text><rect x="150" y="100" width="54" height="40" rx="6" className="ov2459-a"/><text x="177.0" y="125.0" className="ov2459-t">2</text><rect x="210" y="100" width="54" height="40" rx="6" className="ov2459-a"/><text x="237.0" y="125.0" className="ov2459-t">3</text><rect x="270" y="100" width="54" height="40" rx="6" className="ov2459-a"/><text x="297.0" y="125.0" className="ov2459-t">4</text><text x="170" y="160" className="ov2459-t">answer 3</text></svg>
          <div className="ov2459-cap">Cycle with the empty slot costs length minus 1; answer 3 moves</div>
        </div>
      </div>
      <div className="ov2459-goal">Goal: split the moves into cycles of the target mapping: a cycle holding the empty slot costs its length minus one, any other costs its length plus one</div>
    </div>
  )
}
