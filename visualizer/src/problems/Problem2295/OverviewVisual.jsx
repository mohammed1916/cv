const css = `
.ov2295{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2295-title{font-size:0.9rem;color:var(--text-dim)}
.ov2295-stage{display:grid}
.ov2295-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2295-svg{width:100%;height:auto;max-height:190px}
.ov2295-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2295-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2295-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2295-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2295-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2295-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2295-f{fill:var(--primary)}
.ov2295-p{transform-box:fill-box;transform-origin:center;animation:ov2295-pulse 1.6s ease-in-out infinite}
.ov2295-m{animation:ov2295-mv 2s ease-in-out infinite}
.ov2295-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2295-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2295-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2295-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2295-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2295-s0{animation-name:ov2295-k0}
@keyframes ov2295-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2295-s1{animation-name:ov2295-k1}
@keyframes ov2295-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2295-s2{animation-name:ov2295-k2}
@keyframes ov2295-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2295-s3{animation-name:ov2295-k3}
@media (prefers-reduced-motion: reduce){.ov2295-s{animation:none!important;opacity:0}.ov2295-s3{animation:none!important;opacity:1}.ov2295-m,.ov2295-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2295" role="img" aria-label="Replace Elements in an Array: a hash map from value to index lets each replacement find its slot without scanning the array">
      <style>{css}</style>
      <div className="ov2295-title">Replace Elements in an Array</div>
      <div className="ov2295-stage">
        <div className="ov2295-s ov2295-s0">
          <svg viewBox="0 0 340 170" className="ov2295-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="42.0" y="75.0" className="ov2295-t">1</text><text x="42.0" y="106" className="ov2295-d">0</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="92.0" y="75.0" className="ov2295-t">2</text><text x="92.0" y="106" className="ov2295-d">1</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="142.0" y="75.0" className="ov2295-t">4</text><text x="142.0" y="106" className="ov2295-d">2</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="192.0" y="75.0" className="ov2295-t">6</text><text x="192.0" y="106" className="ov2295-d">3</text></svg>
          <div className="ov2295-cap">Start: nums 1 2 4 6, map 1-&gt;0, 2-&gt;1, 4-&gt;2, 6-&gt;3</div>
        </div>
        <div className="ov2295-s ov2295-s1">
          <svg viewBox="0 0 340 170" className="ov2295-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="42.0" y="75.0" className="ov2295-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="92.0" y="75.0" className="ov2295-t">2</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2295-h"/><text x="142.0" y="75.0" className="ov2295-t">4</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="192.0" y="75.0" className="ov2295-t">6</text><text x="170" y="110" className="ov2295-d">map lookup 4 -&gt; 2</text></svg>
          <div className="ov2295-cap">Replace 4 with 9: the map gives index 2 at once</div>
        </div>
        <div className="ov2295-s ov2295-s2">
          <svg viewBox="0 0 340 170" className="ov2295-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="42.0" y="75.0" className="ov2295-t">1</text><text x="42.0" y="106" className="ov2295-d">0</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="92.0" y="75.0" className="ov2295-t">2</text><text x="92.0" y="106" className="ov2295-d">1</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2295-h"/><text x="142.0" y="75.0" className="ov2295-t">9</text><text x="142.0" y="106" className="ov2295-d">2</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="192.0" y="75.0" className="ov2295-t">6</text><text x="192.0" y="106" className="ov2295-d">3</text></svg>
          <div className="ov2295-cap">Write 9 at index 2 and move the map entry: 9-&gt;2 replaces 4</div>
        </div>
        <div className="ov2295-s ov2295-s3">
          <svg viewBox="0 0 340 170" className="ov2295-svg" role="presentation"><rect x="20" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="42.0" y="75.0" className="ov2295-t">1</text><rect x="70" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="92.0" y="75.0" className="ov2295-t">2</text><rect x="120" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="142.0" y="75.0" className="ov2295-t">9</text><rect x="170" y="50" width="44" height="40" rx="6" className="ov2295-b"/><text x="192.0" y="75.0" className="ov2295-t">6</text></svg>
          <div className="ov2295-cap">Each replacement is one lookup and one write</div>
        </div>
      </div>
      <div className="ov2295-goal">Goal: a hash map from value to index lets each replacement find its slot without scanning the array</div>
    </div>
  )
}
