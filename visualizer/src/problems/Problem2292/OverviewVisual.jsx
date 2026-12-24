const css = `
.ov2292{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2292-title{font-size:0.9rem;color:var(--text-dim)}
.ov2292-stage{display:grid}
.ov2292-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2292-svg{width:100%;height:auto;max-height:190px}
.ov2292-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2292-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2292-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2292-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2292-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2292-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2292-f{fill:var(--primary)}
.ov2292-p{transform-box:fill-box;transform-origin:center;animation:ov2292-pulse 1.6s ease-in-out infinite}
.ov2292-m{animation:ov2292-mv 2s ease-in-out infinite}
.ov2292-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2292-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2292-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2292-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2292-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2292-s0{animation-name:ov2292-k0}
@keyframes ov2292-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2292-s1{animation-name:ov2292-k1}
@keyframes ov2292-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2292-s2{animation-name:ov2292-k2}
@media (prefers-reduced-motion: reduce){.ov2292-s{animation:none!important;opacity:0}.ov2292-s2{animation:none!important;opacity:1}.ov2292-m,.ov2292-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2292" role="img" aria-label="Products With Three or More Orders in Two Consecutive Years: keep a product only if two neighbouring years each have at least three orders">
      <style>{css}</style>
      <div className="ov2292-title">Products With Three or More Orders in Two Consecutive Years</div>
      <div className="ov2292-stage">
        <div className="ov2292-s ov2292-s0">
          <svg viewBox="0 0 340 170" className="ov2292-svg" role="presentation"><rect x="90" y="50" width="50" height="40" rx="6" className="ov2292-b"/><text x="115.0" y="75.0" className="ov2292-t">P1 4</text><text x="115.0" y="106" className="ov2292-d">2020</text><rect x="146" y="50" width="50" height="40" rx="6" className="ov2292-b"/><text x="171.0" y="75.0" className="ov2292-t">3</text><text x="171.0" y="106" className="ov2292-d">2021</text><rect x="202" y="50" width="50" height="40" rx="6" className="ov2292-b"/><text x="227.0" y="75.0" className="ov2292-t">1</text><text x="227.0" y="106" className="ov2292-d">2022</text><text x="40" y="40" className="ov2292-t">P1</text><rect x="90" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="115.0" y="120.0" className="ov2292-t">P2 3</text><rect x="146" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="171.0" y="120.0" className="ov2292-t">1</text><rect x="202" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="227.0" y="120.0" className="ov2292-t">4</text></svg>
          <div className="ov2292-cap">Count orders per product and year (invented sample)</div>
        </div>
        <div className="ov2292-s ov2292-s1">
          <svg viewBox="0 0 340 170" className="ov2292-svg" role="presentation"><rect x="90" y="50" width="50" height="40" rx="6" className="ov2292-h"/><text x="115.0" y="75.0" className="ov2292-t">P1 4</text><text x="115.0" y="106" className="ov2292-d">2020</text><rect x="146" y="50" width="50" height="40" rx="6" className="ov2292-h"/><text x="171.0" y="75.0" className="ov2292-t">3</text><text x="171.0" y="106" className="ov2292-d">2021</text><rect x="202" y="50" width="50" height="40" rx="6" className="ov2292-b"/><text x="227.0" y="75.0" className="ov2292-t">1</text><text x="227.0" y="106" className="ov2292-d">2022</text><rect x="90" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="115.0" y="120.0" className="ov2292-t">P2 3</text><rect x="146" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="171.0" y="120.0" className="ov2292-t">1</text><rect x="202" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="227.0" y="120.0" className="ov2292-t">4</text></svg>
          <div className="ov2292-cap">P1 has 4 and 3 in 2020 and 2021, two busy years in a row</div>
        </div>
        <div className="ov2292-s ov2292-s2">
          <svg viewBox="0 0 340 170" className="ov2292-svg" role="presentation"><rect x="90" y="50" width="50" height="40" rx="6" className="ov2292-h"/><text x="115.0" y="75.0" className="ov2292-t">P1 4</text><rect x="146" y="50" width="50" height="40" rx="6" className="ov2292-h"/><text x="171.0" y="75.0" className="ov2292-t">3</text><rect x="202" y="50" width="50" height="40" rx="6" className="ov2292-b"/><text x="227.0" y="75.0" className="ov2292-t">1</text><rect x="90" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="115.0" y="120.0" className="ov2292-t">P2 3</text><rect x="146" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="171.0" y="120.0" className="ov2292-t">1</text><rect x="202" y="95" width="50" height="40" rx="6" className="ov2292-b"/><text x="227.0" y="120.0" className="ov2292-t">4</text></svg>
          <div className="ov2292-cap">P2 has no two busy years in a row, so it is dropped; P1 is the answer</div>
        </div>
      </div>
      <div className="ov2292-goal">Goal: keep a product only if two neighbouring years each have at least three orders</div>
    </div>
  )
}
