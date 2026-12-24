const css = `
.ov2407{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2407-title{font-size:0.9rem;color:var(--text-dim)}
.ov2407-stage{display:grid}
.ov2407-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2407-svg{width:100%;height:auto;max-height:190px}
.ov2407-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2407-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2407-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2407-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2407-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2407-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2407-f{fill:var(--primary)}
.ov2407-p{transform-box:fill-box;transform-origin:center;animation:ov2407-pulse 1.6s ease-in-out infinite}
.ov2407-m{animation:ov2407-mv 2s ease-in-out infinite}
.ov2407-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2407-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2407-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2407-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2407-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2407-s0{animation-name:ov2407-k0}
@keyframes ov2407-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2407-s1{animation-name:ov2407-k1}
@keyframes ov2407-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2407-s2{animation-name:ov2407-k2}
@media (prefers-reduced-motion: reduce){.ov2407-s{animation:none!important;opacity:0}.ov2407-s2{animation:none!important;opacity:1}.ov2407-m,.ov2407-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2407" role="img" aria-label="Longest Increasing Subsequence II: for each value the best run ending just below it within k is a range maximum over values, kept in a segment tree">
      <style>{css}</style>
      <div className="ov2407-title">Longest Increasing Subsequence II</div>
      <div className="ov2407-stage">
        <div className="ov2407-s ov2407-s0">
          <svg viewBox="0 0 340 170" className="ov2407-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2407-b"/><text x="65.0" y="75.0" className="ov2407-t">4</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2407-b"/><text x="121.0" y="75.0" className="ov2407-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2407-b"/><text x="177.0" y="75.0" className="ov2407-t">5</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2407-b"/><text x="233.0" y="75.0" className="ov2407-t">9</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2407-b"/><text x="289.0" y="75.0" className="ov2407-t">7</text></svg>
          <div className="ov2407-cap">Values 4 2 5 9 7 with k = 2: a step may rise by at most 2</div>
        </div>
        <div className="ov2407-s ov2407-s1">
          <svg viewBox="0 0 340 170" className="ov2407-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2407-h"/><text x="65.0" y="75.0" className="ov2407-t">4</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2407-b"/><text x="121.0" y="75.0" className="ov2407-t">2</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2407-h"/><text x="177.0" y="75.0" className="ov2407-t">5</text><text x="170" y="130" className="ov2407-d">range max over values 3 to 4</text></svg>
          <div className="ov2407-cap">For 5, look back at values 3 to 4 within k: the best run ends at 4</div>
        </div>
        <div className="ov2407-s ov2407-s2">
          <svg viewBox="0 0 340 170" className="ov2407-svg" role="presentation"><rect x="60" y="100" width="50" height="40" rx="6" className="ov2407-a"/><text x="85.0" y="125.0" className="ov2407-t">2</text><rect x="116" y="100" width="50" height="40" rx="6" className="ov2407-a"/><text x="141.0" y="125.0" className="ov2407-t">4</text><rect x="172" y="100" width="50" height="40" rx="6" className="ov2407-a"/><text x="197.0" y="125.0" className="ov2407-t">5</text><rect x="228" y="100" width="50" height="40" rx="6" className="ov2407-a"/><text x="253.0" y="125.0" className="ov2407-t">7</text><text x="170" y="160" className="ov2407-t">answer 4</text></svg>
          <div className="ov2407-cap">Best chain 2, 4, 5, 7: length 4</div>
        </div>
      </div>
      <div className="ov2407-goal">Goal: for each value the best run ending just below it within k is a range maximum over values, kept in a segment tree</div>
    </div>
  )
}
