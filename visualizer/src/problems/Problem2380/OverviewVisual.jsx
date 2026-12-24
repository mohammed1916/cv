const css = `
.ov2380{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2380-title{font-size:0.9rem;color:var(--text-dim)}
.ov2380-stage{display:grid}
.ov2380-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2380-svg{width:100%;height:auto;max-height:190px}
.ov2380-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2380-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2380-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2380-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2380-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2380-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2380-f{fill:var(--primary)}
.ov2380-p{transform-box:fill-box;transform-origin:center;animation:ov2380-pulse 1.6s ease-in-out infinite}
.ov2380-m{animation:ov2380-mv 2s ease-in-out infinite}
.ov2380-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2380-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2380-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2380-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2380-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2380-s0{animation-name:ov2380-k0}
@keyframes ov2380-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2380-s1{animation-name:ov2380-k1}
@keyframes ov2380-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2380-s2{animation-name:ov2380-k2}
@media (prefers-reduced-motion: reduce){.ov2380-s{animation:none!important;opacity:0}.ov2380-s2{animation:none!important;opacity:1}.ov2380-m,.ov2380-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2380" role="img" aria-label="Time Needed to Rearrange a Binary String: each second every 01 pair swaps; the time a zero needs follows from the count of ones before it">
      <style>{css}</style>
      <div className="ov2380-title">Time Needed to Rearrange a Binary String</div>
      <div className="ov2380-stage">
        <div className="ov2380-s ov2380-s0">
          <svg viewBox="0 0 340 170" className="ov2380-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="82.0" y="75.0" className="ov2380-t">0</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="132.0" y="75.0" className="ov2380-t">1</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="182.0" y="75.0" className="ov2380-t">1</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="232.0" y="75.0" className="ov2380-t">0</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="282.0" y="75.0" className="ov2380-t">1</text></svg>
          <div className="ov2380-cap">String 0 1 1 0 1: each 01 pair swaps each second</div>
        </div>
        <div className="ov2380-s ov2380-s1">
          <svg viewBox="0 0 340 170" className="ov2380-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="82.0" y="75.0" className="ov2380-t">1</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2380-h"/><text x="132.0" y="75.0" className="ov2380-t">0</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="182.0" y="75.0" className="ov2380-t">1</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2380-h"/><text x="232.0" y="75.0" className="ov2380-t">0</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="282.0" y="75.0" className="ov2380-t">1</text></svg>
          <div className="ov2380-cap">Second 1: the 01 pairs swap, zeros move left</div>
        </div>
        <div className="ov2380-s ov2380-s2">
          <svg viewBox="0 0 340 170" className="ov2380-svg" role="presentation"><rect x="60" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="82.0" y="75.0" className="ov2380-t">0</text><rect x="110" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="132.0" y="75.0" className="ov2380-t">0</text><rect x="160" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="182.0" y="75.0" className="ov2380-t">1</text><rect x="210" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="232.0" y="75.0" className="ov2380-t">1</text><rect x="260" y="50" width="44" height="40" rx="6" className="ov2380-b"/><text x="282.0" y="75.0" className="ov2380-t">1</text><text x="170" y="140" className="ov2380-t">answer 2</text></svg>
          <div className="ov2380-cap">Zeros keep moving until none sit after a one: 2 seconds</div>
        </div>
      </div>
      <div className="ov2380-goal">Goal: each second every 01 pair swaps; the time a zero needs follows from the count of ones before it</div>
    </div>
  )
}
