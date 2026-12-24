const css = `
.ov2308{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2308-title{font-size:0.9rem;color:var(--text-dim)}
.ov2308-stage{display:grid}
.ov2308-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2308-svg{width:100%;height:auto;max-height:190px}
.ov2308-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2308-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2308-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2308-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2308-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2308-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2308-f{fill:var(--primary)}
.ov2308-p{transform-box:fill-box;transform-origin:center;animation:ov2308-pulse 1.6s ease-in-out infinite}
.ov2308-m{animation:ov2308-mv 2s ease-in-out infinite}
.ov2308-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2308-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2308-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2308-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2308-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2308-s0{animation-name:ov2308-k0}
@keyframes ov2308-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2308-s1{animation-name:ov2308-k1}
@keyframes ov2308-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2308-s2{animation-name:ov2308-k2}
@media (prefers-reduced-motion: reduce){.ov2308-s{animation:none!important;opacity:0}.ov2308-s2{animation:none!important;opacity:1}.ov2308-m,.ov2308-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2308" role="img" aria-label="Arrange Table by Gender: number the users inside each gender, then read the groups in round-robin order">
      <style>{css}</style>
      <div className="ov2308-title">Arrange Table by Gender</div>
      <div className="ov2308-stage">
        <div className="ov2308-s ov2308-s0">
          <svg viewBox="0 0 340 170" className="ov2308-svg" role="presentation"><rect x="20" y="50" width="70" height="40" rx="6" className="ov2308-b"/><text x="55.0" y="75.0" className="ov2308-t">u1 m</text><rect x="96" y="50" width="70" height="40" rx="6" className="ov2308-b"/><text x="131.0" y="75.0" className="ov2308-t">u2 f</text><rect x="172" y="50" width="70" height="40" rx="6" className="ov2308-b"/><text x="207.0" y="75.0" className="ov2308-t">u3 m</text><rect x="248" y="50" width="70" height="40" rx="6" className="ov2308-b"/><text x="283.0" y="75.0" className="ov2308-t">u4 f</text></svg>
          <div className="ov2308-cap">Rows: (user, gender) in the sample</div>
        </div>
        <div className="ov2308-s ov2308-s1">
          <svg viewBox="0 0 340 170" className="ov2308-svg" role="presentation"><rect x="20" y="50" width="70" height="40" rx="6" className="ov2308-h"/><text x="55.0" y="75.0" className="ov2308-t">m1 u1</text><rect x="96" y="50" width="70" height="40" rx="6" className="ov2308-h"/><text x="131.0" y="75.0" className="ov2308-t">f1 u2</text><rect x="172" y="50" width="70" height="40" rx="6" className="ov2308-h"/><text x="207.0" y="75.0" className="ov2308-t">m2 u3</text><rect x="248" y="50" width="70" height="40" rx="6" className="ov2308-h"/><text x="283.0" y="75.0" className="ov2308-t">f2 u4</text></svg>
          <div className="ov2308-cap">Number each user inside their gender: m 1, 2 and f 1, 2</div>
        </div>
        <div className="ov2308-s ov2308-s2">
          <svg viewBox="0 0 340 170" className="ov2308-svg" role="presentation"><rect x="20" y="50" width="70" height="40" rx="6" className="ov2308-b"/><text x="55.0" y="75.0" className="ov2308-t">u2</text><rect x="96" y="50" width="70" height="40" rx="6" className="ov2308-b"/><text x="131.0" y="75.0" className="ov2308-t">u1</text><rect x="172" y="50" width="70" height="40" rx="6" className="ov2308-b"/><text x="207.0" y="75.0" className="ov2308-t">u4</text><rect x="248" y="50" width="70" height="40" rx="6" className="ov2308-b"/><text x="283.0" y="75.0" className="ov2308-t">u3</text><text x="170" y="130" className="ov2308-d">f, m, f, m</text></svg>
          <div className="ov2308-cap">Round-robin order: take the first of each gender, then the second</div>
        </div>
      </div>
      <div className="ov2308-goal">Goal: number the users inside each gender, then read the groups in round-robin order</div>
    </div>
  )
}
