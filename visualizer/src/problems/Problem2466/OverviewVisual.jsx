const css = `
.ov2466{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2466-title{font-size:0.9rem;color:var(--text-dim)}
.ov2466-stage{display:grid}
.ov2466-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2466-svg{width:100%;height:auto;max-height:190px}
.ov2466-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2466-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2466-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2466-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2466-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2466-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2466-f{fill:var(--primary)}
.ov2466-p{transform-box:fill-box;transform-origin:center;animation:ov2466-pulse 1.6s ease-in-out infinite}
.ov2466-m{animation:ov2466-mv 2s ease-in-out infinite}
.ov2466-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2466-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2466-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2466-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2466-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2466-s0{animation-name:ov2466-k0}
@keyframes ov2466-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2466-s1{animation-name:ov2466-k1}
@keyframes ov2466-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2466-s2{animation-name:ov2466-k2}
@media (prefers-reduced-motion: reduce){.ov2466-s{animation:none!important;opacity:0}.ov2466-s2{animation:none!important;opacity:1}.ov2466-m,.ov2466-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2466" role="img" aria-label="Count Ways To Build Good Strings: count strings by length, where each length adds one zero block or one one block to a shorter string">
      <style>{css}</style>
      <div className="ov2466-title">Count Ways To Build Good Strings</div>
      <div className="ov2466-stage">
        <div className="ov2466-s ov2466-s0">
          <svg viewBox="0 0 340 170" className="ov2466-svg" role="presentation"><rect x="130" y="50" width="54" height="40" rx="6" className="ov2466-b"/><text x="157.0" y="75.0" className="ov2466-t">0</text><text x="157.0" y="106" className="ov2466-d">len z</text><rect x="190" y="50" width="54" height="40" rx="6" className="ov2466-b"/><text x="217.0" y="75.0" className="ov2466-t">1</text><text x="217.0" y="106" className="ov2466-d">len o</text></svg>
          <div className="ov2466-cap">Good strings build from blocks of lengths zero and one</div>
        </div>
        <div className="ov2466-s ov2466-s1">
          <svg viewBox="0 0 340 170" className="ov2466-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2466-b"/><text x="85.0" y="75.0" className="ov2466-t">1</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2466-b"/><text x="141.0" y="75.0" className="ov2466-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2466-h"/><text x="197.0" y="75.0" className="ov2466-t">3</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2466-b"/><text x="253.0" y="75.0" className="ov2466-t">4</text><text x="170" y="140" className="ov2466-d">ways per length</text></svg>
          <div className="ov2466-cap">Length 1 to 2 steps: count each way to reach each length</div>
        </div>
        <div className="ov2466-s ov2466-s2">
          <svg viewBox="0 0 340 170" className="ov2466-svg" role="presentation"><text x="170" y="160" className="ov2466-t">answer for lengths in range</text></svg>
          <div className="ov2466-cap">Sum the counts for lengths between low and high</div>
        </div>
      </div>
      <div className="ov2466-goal">Goal: count strings by length, where each length adds one zero block or one one block to a shorter string</div>
    </div>
  )
}
