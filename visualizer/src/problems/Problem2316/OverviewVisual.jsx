const css = `
.ov2316{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2316-title{font-size:0.9rem;color:var(--text-dim)}
.ov2316-stage{display:grid}
.ov2316-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2316-svg{width:100%;height:auto;max-height:190px}
.ov2316-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2316-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2316-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2316-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2316-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2316-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2316-f{fill:var(--primary)}
.ov2316-p{transform-box:fill-box;transform-origin:center;animation:ov2316-pulse 1.6s ease-in-out infinite}
.ov2316-m{animation:ov2316-mv 2s ease-in-out infinite}
.ov2316-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2316-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2316-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2316-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2316-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2316-s0{animation-name:ov2316-k0}
@keyframes ov2316-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2316-s1{animation-name:ov2316-k1}
@keyframes ov2316-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2316-s2{animation-name:ov2316-k2}
@media (prefers-reduced-motion: reduce){.ov2316-s{animation:none!important;opacity:0}.ov2316-s2{animation:none!important;opacity:1}.ov2316-m,.ov2316-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2316" role="img" aria-label="Count Unreachable Pairs of Nodes in an Undirected Graph: merge connected nodes with union-find, then count pairs that cross between different components">
      <style>{css}</style>
      <div className="ov2316-title">Count Unreachable Pairs of Nodes in an Undirected Graph</div>
      <div className="ov2316-stage">
        <div className="ov2316-s ov2316-s0">
          <svg viewBox="0 0 340 170" className="ov2316-svg" role="presentation"><rect x="10" y="50" width="38" height="40" rx="6" className="ov2316-b"/><text x="29.0" y="75.0" className="ov2316-t">1</text><rect x="54" y="50" width="38" height="40" rx="6" className="ov2316-b"/><text x="73.0" y="75.0" className="ov2316-t">2</text><rect x="98" y="50" width="38" height="40" rx="6" className="ov2316-b"/><text x="117.0" y="75.0" className="ov2316-t">3</text><rect x="142" y="50" width="38" height="40" rx="6" className="ov2316-b"/><text x="161.0" y="75.0" className="ov2316-t">4</text><rect x="186" y="50" width="38" height="40" rx="6" className="ov2316-b"/><text x="205.0" y="75.0" className="ov2316-t">5</text><rect x="230" y="50" width="38" height="40" rx="6" className="ov2316-b"/><text x="249.0" y="75.0" className="ov2316-t">6</text><rect x="274" y="50" width="38" height="40" rx="6" className="ov2316-b"/><text x="293.0" y="75.0" className="ov2316-t">7</text></svg>
          <div className="ov2316-cap">Seven nodes start as separate singletons</div>
        </div>
        <div className="ov2316-s ov2316-s1">
          <svg viewBox="0 0 340 170" className="ov2316-svg" role="presentation"><text x="90" y="60" className="ov2316-t">component A: 1 2 3</text><text x="250" y="60" className="ov2316-t">component B: 4 5 6 7</text><rect x="10" y="120" width="38" height="40" rx="6" className="ov2316-b"/><text x="29.0" y="145.0" className="ov2316-t">7</text></svg>
          <div className="ov2316-cap">Edges join 1-2-3 and 4-5-6-7 into two components</div>
        </div>
        <div className="ov2316-s ov2316-s2">
          <svg viewBox="0 0 340 170" className="ov2316-svg" role="presentation"><text x="170" y="80" className="ov2316-t">3 times 4 = 12 pairs</text><text x="170" y="120" className="ov2316-d">cross the two components</text></svg>
          <div className="ov2316-cap">Unreachable pairs = size A times size B = 3 times 4</div>
        </div>
      </div>
      <div className="ov2316-goal">Goal: merge connected nodes with union-find, then count pairs that cross between different components</div>
    </div>
  )
}
