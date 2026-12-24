const css = `
.ov2406{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2406-title{font-size:0.9rem;color:var(--text-dim)}
.ov2406-stage{display:grid}
.ov2406-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2406-svg{width:100%;height:auto;max-height:190px}
.ov2406-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2406-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2406-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2406-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2406-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2406-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2406-f{fill:var(--primary)}
.ov2406-p{transform-box:fill-box;transform-origin:center;animation:ov2406-pulse 1.6s ease-in-out infinite}
.ov2406-m{animation:ov2406-mv 2s ease-in-out infinite}
.ov2406-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2406-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2406-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2406-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2406-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2406-s0{animation-name:ov2406-k0}
@keyframes ov2406-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2406-s1{animation-name:ov2406-k1}
@keyframes ov2406-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2406-s2{animation-name:ov2406-k2}
@media (prefers-reduced-motion: reduce){.ov2406-s{animation:none!important;opacity:0}.ov2406-s2{animation:none!important;opacity:1}.ov2406-m,.ov2406-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2406" role="img" aria-label="Divide Intervals Into Minimum Number of Groups: sort intervals by start and reuse the earliest-finishing group that is free; the group count equals the largest overlap">
      <style>{css}</style>
      <div className="ov2406-title">Divide Intervals Into Minimum Number of Groups</div>
      <div className="ov2406-stage">
        <div className="ov2406-s ov2406-s0">
          <svg viewBox="0 0 340 170" className="ov2406-svg" role="presentation"><rect x="40" y="120" width="80" height="30" rx="3" className="ov2406-b"/><text x="80.0" y="115" className="ov2406-d">3</text><text x="80.0" y="164" className="ov2406-d">[1,4]</text><rect x="140" y="120" width="80" height="30" rx="3" className="ov2406-b"/><text x="180.0" y="115" className="ov2406-d">3</text><text x="180.0" y="164" className="ov2406-d">[2,5]</text><rect x="240" y="130" width="80" height="20" rx="3" className="ov2406-b"/><text x="280.0" y="125" className="ov2406-d">2</text><text x="280.0" y="164" className="ov2406-d">[6,8]</text><line x1="34" y1="150" x2="340" y2="150" className="ov2406-l"/></svg>
          <div className="ov2406-cap">Intervals [1,4], [2,5], [6,8] sorted by start</div>
        </div>
        <div className="ov2406-s ov2406-s1">
          <svg viewBox="0 0 340 170" className="ov2406-svg" role="presentation"><rect x="100" y="50" width="64" height="40" rx="6" className="ov2406-h"/><text x="132.0" y="75.0" className="ov2406-t">G1</text><rect x="170" y="50" width="64" height="40" rx="6" className="ov2406-h"/><text x="202.0" y="75.0" className="ov2406-t">G2</text><text x="170" y="130" className="ov2406-d">2 groups busy</text></svg>
          <div className="ov2406-cap">[2,5] overlaps [1,4] so it needs a second group</div>
        </div>
        <div className="ov2406-s ov2406-s2">
          <svg viewBox="0 0 340 170" className="ov2406-svg" role="presentation"><rect x="100" y="50" width="64" height="40" rx="6" className="ov2406-h"/><text x="132.0" y="75.0" className="ov2406-t">G1 6-8</text><rect x="170" y="50" width="64" height="40" rx="6" className="ov2406-b"/><text x="202.0" y="75.0" className="ov2406-t">G2 2-5</text><text x="170" y="160" className="ov2406-t">answer 2</text></svg>
          <div className="ov2406-cap">[6,8] reuses group 1, which is free after 4; answer 2 groups</div>
        </div>
      </div>
      <div className="ov2406-goal">Goal: sort intervals by start and reuse the earliest-finishing group that is free; the group count equals the largest overlap</div>
    </div>
  )
}
