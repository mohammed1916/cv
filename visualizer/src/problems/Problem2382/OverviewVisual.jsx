const css = `
.ov2382{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2382-title{font-size:0.9rem;color:var(--text-dim)}
.ov2382-stage{display:grid}
.ov2382-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2382-svg{width:100%;height:auto;max-height:190px}
.ov2382-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2382-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2382-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2382-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2382-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2382-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2382-f{fill:var(--primary)}
.ov2382-p{transform-box:fill-box;transform-origin:center;animation:ov2382-pulse 1.6s ease-in-out infinite}
.ov2382-m{animation:ov2382-mv 2s ease-in-out infinite}
.ov2382-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2382-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2382-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2382-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2382-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2382-s0{animation-name:ov2382-k0}
@keyframes ov2382-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2382-s1{animation-name:ov2382-k1}
@keyframes ov2382-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2382-s2{animation-name:ov2382-k2}
@media (prefers-reduced-motion: reduce){.ov2382-s{animation:none!important;opacity:0}.ov2382-s2{animation:none!important;opacity:1}.ov2382-m,.ov2382-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2382" role="img" aria-label="Maximum Segment Sum After Removals: run removals backwards, adding values back and merging neighbouring segments with union-find to track the best sum">
      <style>{css}</style>
      <div className="ov2382-title">Maximum Segment Sum After Removals</div>
      <div className="ov2382-stage">
        <div className="ov2382-s ov2382-s0">
          <svg viewBox="0 0 340 170" className="ov2382-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2382-b"/><text x="85.0" y="75.0" className="ov2382-t">3</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2382-b"/><text x="141.0" y="75.0" className="ov2382-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2382-b"/><text x="197.0" y="75.0" className="ov2382-t">4</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2382-b"/><text x="253.0" y="75.0" className="ov2382-t">5</text></svg>
          <div className="ov2382-cap">Values 3 2 4 5 and removal order: remove 5 first, then 4, then 2 and 3 last</div>
        </div>
        <div className="ov2382-s ov2382-s1">
          <svg viewBox="0 0 340 170" className="ov2382-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2382-b"/><text x="85.0" y="75.0" className="ov2382-t">3</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2382-b"/><text x="141.0" y="75.0" className="ov2382-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2382-h"/><text x="197.0" y="75.0" className="ov2382-t">4</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2382-h"/><text x="253.0" y="75.0" className="ov2382-t">5</text><text x="170" y="140" className="ov2382-d">segment sum 9</text></svg>
          <div className="ov2382-cap">Add 5 back: a segment of 5 alone; add 4 back, it merges with 5 to 9</div>
        </div>
        <div className="ov2382-s ov2382-s2">
          <svg viewBox="0 0 340 170" className="ov2382-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2382-h"/><text x="85.0" y="75.0" className="ov2382-t">3</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2382-h"/><text x="141.0" y="75.0" className="ov2382-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2382-h"/><text x="197.0" y="75.0" className="ov2382-t">4</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2382-h"/><text x="253.0" y="75.0" className="ov2382-t">5</text><text x="170" y="160" className="ov2382-t">answer 14</text></svg>
          <div className="ov2382-cap">Add 2 and 3 back: everything merges into one segment of 14</div>
        </div>
      </div>
      <div className="ov2382-goal">Goal: run removals backwards, adding values back and merging neighbouring segments with union-find to track the best sum</div>
    </div>
  )
}
