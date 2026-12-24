const css = `
.ov2456{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2456-title{font-size:0.9rem;color:var(--text-dim)}
.ov2456-stage{display:grid}
.ov2456-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2456-svg{width:100%;height:auto;max-height:190px}
.ov2456-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2456-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2456-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2456-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2456-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2456-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2456-f{fill:var(--primary)}
.ov2456-p{transform-box:fill-box;transform-origin:center;animation:ov2456-pulse 1.6s ease-in-out infinite}
.ov2456-m{animation:ov2456-mv 2s ease-in-out infinite}
.ov2456-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2456-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2456-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2456-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2456-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2456-s0{animation-name:ov2456-k0}
@keyframes ov2456-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2456-s1{animation-name:ov2456-k1}
@keyframes ov2456-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2456-s2{animation-name:ov2456-k2}
@media (prefers-reduced-motion: reduce){.ov2456-s{animation:none!important;opacity:0}.ov2456-s2{animation:none!important;opacity:1}.ov2456-m,.ov2456-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2456" role="img" aria-label="Most Popular Video Creator: sum views per creator and keep each creator's best video in hash maps, then report the creators whose totals are highest">
      <style>{css}</style>
      <div className="ov2456-title">Most Popular Video Creator</div>
      <div className="ov2456-stage">
        <div className="ov2456-s ov2456-s0">
          <svg viewBox="0 0 340 170" className="ov2456-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2456-b"/><text x="112.0" y="75.0" className="ov2456-t">A 5</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2456-b"/><text x="182.0" y="75.0" className="ov2456-t">B 9</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2456-b"/><text x="252.0" y="75.0" className="ov2456-t">A 7</text></svg>
          <div className="ov2456-cap">Videos (creator, views): A 5, B 9, A 7</div>
        </div>
        <div className="ov2456-s ov2456-s1">
          <svg viewBox="0 0 340 170" className="ov2456-svg" role="presentation"><rect x="100" y="50" width="94" height="40" rx="6" className="ov2456-h"/><text x="147.0" y="75.0" className="ov2456-t">A 12</text><rect x="200" y="50" width="94" height="40" rx="6" className="ov2456-h"/><text x="247.0" y="75.0" className="ov2456-t">B 9</text></svg>
          <div className="ov2456-cap">Totals per creator: A 12, B 9</div>
        </div>
        <div className="ov2456-s ov2456-s2">
          <svg viewBox="0 0 340 170" className="ov2456-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2456-a"/><text x="177.0" y="135.0" className="ov2456-t">A</text><text x="170" y="160" className="ov2456-t">answer A</text></svg>
          <div className="ov2456-cap">Highest total is A with its best video kept</div>
        </div>
      </div>
      <div className="ov2456-goal">Goal: sum views per creator and keep each creator's best video in hash maps, then report the creators whose totals are highest</div>
    </div>
  )
}
