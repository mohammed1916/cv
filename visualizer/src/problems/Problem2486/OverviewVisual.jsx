const css = `
.ov2486{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2486-title{font-size:0.9rem;color:var(--text-dim)}
.ov2486-stage{display:grid}
.ov2486-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2486-svg{width:100%;height:auto;max-height:190px}
.ov2486-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2486-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2486-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2486-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2486-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2486-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2486-f{fill:var(--primary)}
.ov2486-p{transform-box:fill-box;transform-origin:center;animation:ov2486-pulse 1.6s ease-in-out infinite}
.ov2486-m{animation:ov2486-mv 2s ease-in-out infinite}
.ov2486-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2486-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2486-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2486-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2486-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2486-s0{animation-name:ov2486-k0}
@keyframes ov2486-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2486-s1{animation-name:ov2486-k1}
@keyframes ov2486-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2486-s2{animation-name:ov2486-k2}
@media (prefers-reduced-motion: reduce){.ov2486-s{animation:none!important;opacity:0}.ov2486-s2{animation:none!important;opacity:1}.ov2486-m,.ov2486-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2486" role="img" aria-label="Append Characters to String to Make Subsequence: match t greedily inside s with one pointer; whatever part of t is left unmatched must be appended">
      <style>{css}</style>
      <div className="ov2486-title">Append Characters to String to Make Subsequence</div>
      <div className="ov2486-stage">
        <div className="ov2486-s ov2486-s0">
          <svg viewBox="0 0 340 170" className="ov2486-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="37.0" y="75.0" className="ov2486-t">c</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="77.0" y="75.0" className="ov2486-t">o</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="117.0" y="75.0" className="ov2486-t">a</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="157.0" y="75.0" className="ov2486-t">c</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="197.0" y="75.0" className="ov2486-t">h</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="237.0" y="75.0" className="ov2486-t">i</text><rect x="260" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="277.0" y="75.0" className="ov2486-t">n</text><rect x="300" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="317.0" y="75.0" className="ov2486-t">g</text></svg>
          <div className="ov2486-cap">s = coaching, t = coding: a pointer walks s and looks for t's letters in order</div>
        </div>
        <div className="ov2486-s ov2486-s1">
          <svg viewBox="0 0 340 170" className="ov2486-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2486-h"/><text x="37.0" y="75.0" className="ov2486-t">c</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2486-h"/><text x="77.0" y="75.0" className="ov2486-t">o</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="117.0" y="75.0" className="ov2486-t">a</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="157.0" y="75.0" className="ov2486-t">c</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="197.0" y="75.0" className="ov2486-t">h</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="237.0" y="75.0" className="ov2486-t">i</text><rect x="260" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="277.0" y="75.0" className="ov2486-t">n</text><rect x="300" y="50" width="34" height="40" rx="6" className="ov2486-b"/><text x="317.0" y="75.0" className="ov2486-t">g</text><text x="170" y="140" className="ov2486-d">t has 'd' left</text></svg>
          <div className="ov2486-cap">c, o match; d has no match in the rest of s</div>
        </div>
        <div className="ov2486-s ov2486-s2">
          <svg viewBox="0 0 340 170" className="ov2486-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2486-a"/><text x="177.0" y="135.0" className="ov2486-t">d</text><text x="170" y="160" className="ov2486-t">answer 1</text></svg>
          <div className="ov2486-cap">Unmatched part of t is d: append 1 character</div>
        </div>
      </div>
      <div className="ov2486-goal">Goal: match t greedily inside s with one pointer; whatever part of t is left unmatched must be appended</div>
    </div>
  )
}
