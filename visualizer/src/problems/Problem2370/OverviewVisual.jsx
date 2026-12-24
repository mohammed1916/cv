const css = `
.ov2370{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2370-title{font-size:0.9rem;color:var(--text-dim)}
.ov2370-stage{display:grid}
.ov2370-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2370-svg{width:100%;height:auto;max-height:190px}
.ov2370-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2370-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2370-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2370-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2370-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2370-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2370-f{fill:var(--primary)}
.ov2370-p{transform-box:fill-box;transform-origin:center;animation:ov2370-pulse 1.6s ease-in-out infinite}
.ov2370-m{animation:ov2370-mv 2s ease-in-out infinite}
.ov2370-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2370-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2370-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2370-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2370-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2370-s0{animation-name:ov2370-k0}
@keyframes ov2370-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2370-s1{animation-name:ov2370-k1}
@keyframes ov2370-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2370-s2{animation-name:ov2370-k2}
@media (prefers-reduced-motion: reduce){.ov2370-s{animation:none!important;opacity:0}.ov2370-s2{animation:none!important;opacity:1}.ov2370-m,.ov2370-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2370" role="img" aria-label="Longest Ideal Subsequence: track the longest chain ending in each letter, and extend it from letters within k steps of the next letter">
      <style>{css}</style>
      <div className="ov2370-title">Longest Ideal Subsequence</div>
      <div className="ov2370-stage">
        <div className="ov2370-s ov2370-s0">
          <svg viewBox="0 0 340 170" className="ov2370-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2370-b"/><text x="127.0" y="75.0" className="ov2370-t">a</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2370-b"/><text x="187.0" y="75.0" className="ov2370-t">c</text><rect x="220" y="50" width="54" height="40" rx="6" className="ov2370-b"/><text x="247.0" y="75.0" className="ov2370-t">e</text></svg>
          <div className="ov2370-cap">Letters a c e with k = 2: neighbours within 2 letters can join</div>
        </div>
        <div className="ov2370-s ov2370-s1">
          <svg viewBox="0 0 340 170" className="ov2370-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2370-h"/><text x="127.0" y="75.0" className="ov2370-t">a</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2370-h"/><text x="187.0" y="75.0" className="ov2370-t">c</text><rect x="220" y="50" width="54" height="40" rx="6" className="ov2370-b"/><text x="247.0" y="75.0" className="ov2370-t">e</text><text x="170" y="130" className="ov2370-d">c chain length 2</text></svg>
          <div className="ov2370-cap">Chain ends at a with length 1; c is within 2 of a, so c extends it to 2</div>
        </div>
        <div className="ov2370-s ov2370-s2">
          <svg viewBox="0 0 340 170" className="ov2370-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2370-h"/><text x="127.0" y="75.0" className="ov2370-t">a</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2370-h"/><text x="187.0" y="75.0" className="ov2370-t">c</text><rect x="220" y="50" width="54" height="40" rx="6" className="ov2370-h"/><text x="247.0" y="75.0" className="ov2370-t">e</text><text x="170" y="160" className="ov2370-t">answer 3</text></svg>
          <div className="ov2370-cap">e is within 2 of c, so chain a c e has length 3</div>
        </div>
      </div>
      <div className="ov2370-goal">Goal: track the longest chain ending in each letter, and extend it from letters within k steps of the next letter</div>
    </div>
  )
}
