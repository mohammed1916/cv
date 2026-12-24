const css = `
.ov2353{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2353-title{font-size:0.9rem;color:var(--text-dim)}
.ov2353-stage{display:grid}
.ov2353-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2353-svg{width:100%;height:auto;max-height:190px}
.ov2353-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2353-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2353-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2353-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2353-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2353-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2353-f{fill:var(--primary)}
.ov2353-p{transform-box:fill-box;transform-origin:center;animation:ov2353-pulse 1.6s ease-in-out infinite}
.ov2353-m{animation:ov2353-mv 2s ease-in-out infinite}
.ov2353-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2353-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2353-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2353-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2353-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2353-s0{animation-name:ov2353-k0}
@keyframes ov2353-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2353-s1{animation-name:ov2353-k1}
@keyframes ov2353-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2353-s2{animation-name:ov2353-k2}
@media (prefers-reduced-motion: reduce){.ov2353-s{animation:none!important;opacity:0}.ov2353-s2{animation:none!important;opacity:1}.ov2353-m,.ov2353-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2353" role="img" aria-label="Design a Food Rating System: keep each cuisine in a heap of ratings, skip stale entries when querying, and break ties by name">
      <style>{css}</style>
      <div className="ov2353-title">Design a Food Rating System</div>
      <div className="ov2353-stage">
        <div className="ov2353-s ov2353-s0">
          <svg viewBox="0 0 340 170" className="ov2353-svg" role="presentation"><rect x="90" y="50" width="94" height="40" rx="6" className="ov2353-b"/><text x="137.0" y="75.0" className="ov2353-t">sushi 9</text><text x="137.0" y="106" className="ov2353-d">japanese</text><rect x="190" y="50" width="94" height="40" rx="6" className="ov2353-b"/><text x="237.0" y="75.0" className="ov2353-t">ramen 7</text><text x="237.0" y="106" className="ov2353-d">japanese</text></svg>
          <div className="ov2353-cap">Food ratings: sushi 9 (japanese), ramen 7 (japanese)</div>
        </div>
        <div className="ov2353-s ov2353-s1">
          <svg viewBox="0 0 340 170" className="ov2353-svg" role="presentation"><rect x="90" y="50" width="94" height="40" rx="6" className="ov2353-h"/><text x="137.0" y="75.0" className="ov2353-t">ramen 10</text><rect x="190" y="50" width="94" height="40" rx="6" className="ov2353-f"/><text x="237.0" y="75.0" className="ov2353-t">ramen 7</text><text x="170" y="130" className="ov2353-d">stale entry is skipped later</text></svg>
          <div className="ov2353-cap">Update ramen to 10: push the new rating; the old entry is stale</div>
        </div>
        <div className="ov2353-s ov2353-s2">
          <svg viewBox="0 0 340 170" className="ov2353-svg" role="presentation"><rect x="110" y="100" width="104" height="40" rx="6" className="ov2353-a"/><text x="162.0" y="125.0" className="ov2353-t">ramen 10</text><text x="170" y="160" className="ov2353-t">answer ramen</text></svg>
          <div className="ov2353-cap">Highest rated japanese: ramen 10 at the top of the heap</div>
        </div>
      </div>
      <div className="ov2353-goal">Goal: keep each cuisine in a heap of ratings, skip stale entries when querying, and break ties by name</div>
    </div>
  )
}
