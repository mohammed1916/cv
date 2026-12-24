const css = `
.ov2468{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2468-title{font-size:0.9rem;color:var(--text-dim)}
.ov2468-stage{display:grid}
.ov2468-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2468-svg{width:100%;height:auto;max-height:190px}
.ov2468-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2468-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2468-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2468-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2468-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2468-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2468-f{fill:var(--primary)}
.ov2468-p{transform-box:fill-box;transform-origin:center;animation:ov2468-pulse 1.6s ease-in-out infinite}
.ov2468-m{animation:ov2468-mv 2s ease-in-out infinite}
.ov2468-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2468-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2468-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2468-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2468-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2468-s0{animation-name:ov2468-k0}
@keyframes ov2468-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2468-s1{animation-name:ov2468-k1}
@keyframes ov2468-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2468-s2{animation-name:ov2468-k2}
@media (prefers-reduced-motion: reduce){.ov2468-s{animation:none!important;opacity:0}.ov2468-s2{animation:none!important;opacity:1}.ov2468-m,.ov2468-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2468" role="img" aria-label="Split Message Based on Limit: find the fewest parts whose index suffixes leave room for the whole message, then fill each part">
      <style>{css}</style>
      <div className="ov2468-title">Split Message Based on Limit</div>
      <div className="ov2468-stage">
        <div className="ov2468-s ov2468-s0">
          <svg viewBox="0 0 340 170" className="ov2468-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2468-b"/><text x="112.0" y="75.0" className="ov2468-t">part 1</text><text x="112.0" y="106" className="ov2468-d">1/3</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2468-b"/><text x="182.0" y="75.0" className="ov2468-t">part 2</text><text x="182.0" y="106" className="ov2468-d">2/3</text><rect x="220" y="50" width="64" height="40" rx="6" className="ov2468-b"/><text x="252.0" y="75.0" className="ov2468-t">part 3</text><text x="252.0" y="106" className="ov2468-d">3/3</text></svg>
          <div className="ov2468-cap">Message split into parts; each part ends with a count suffix</div>
        </div>
        <div className="ov2468-s ov2468-s1">
          <svg viewBox="0 0 340 170" className="ov2468-svg" role="presentation"><rect x="80" y="50" width="64" height="40" rx="6" className="ov2468-h"/><text x="112.0" y="75.0" className="ov2468-t">part 1</text><rect x="150" y="50" width="64" height="40" rx="6" className="ov2468-h"/><text x="182.0" y="75.0" className="ov2468-t">part 2</text><text x="170" y="140" className="ov2468-d">room for text</text></svg>
          <div className="ov2468-cap">Suffix length grows with the part count, so fewer parts leave more room</div>
        </div>
        <div className="ov2468-s ov2468-s2">
          <svg viewBox="0 0 340 170" className="ov2468-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2468-a"/><text x="177.0" y="135.0" className="ov2468-t">2</text><text x="170" y="160" className="ov2468-t">answer 2 parts</text></svg>
          <div className="ov2468-cap">Fewest parts that fit: answer 2 parts</div>
        </div>
      </div>
      <div className="ov2468-goal">Goal: find the fewest parts whose index suffixes leave room for the whole message, then fill each part</div>
    </div>
  )
}
