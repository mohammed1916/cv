const css = `
.ov2401{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2401-title{font-size:0.9rem;color:var(--text-dim)}
.ov2401-stage{display:grid}
.ov2401-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2401-svg{width:100%;height:auto;max-height:190px}
.ov2401-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2401-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2401-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2401-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2401-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2401-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2401-f{fill:var(--primary)}
.ov2401-p{transform-box:fill-box;transform-origin:center;animation:ov2401-pulse 1.6s ease-in-out infinite}
.ov2401-m{animation:ov2401-mv 2s ease-in-out infinite}
.ov2401-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2401-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2401-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2401-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2401-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2401-s0{animation-name:ov2401-k0}
@keyframes ov2401-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2401-s1{animation-name:ov2401-k1}
@keyframes ov2401-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2401-s2{animation-name:ov2401-k2}
@media (prefers-reduced-motion: reduce){.ov2401-s{animation:none!important;opacity:0}.ov2401-s2{animation:none!important;opacity:1}.ov2401-m,.ov2401-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2401" role="img" aria-label="Longest Nice Subarray: grow the window while no two elements share a set bit, and shrink from the left when a clash appears">
      <style>{css}</style>
      <div className="ov2401-title">Longest Nice Subarray</div>
      <div className="ov2401-stage">
        <div className="ov2401-s ov2401-s0">
          <svg viewBox="0 0 340 170" className="ov2401-svg" role="presentation"><rect x="40" y="50" width="64" height="40" rx="6" className="ov2401-b"/><text x="72.0" y="75.0" className="ov2401-t">1</text><text x="72.0" y="106" className="ov2401-d">001</text><rect x="110" y="50" width="64" height="40" rx="6" className="ov2401-b"/><text x="142.0" y="75.0" className="ov2401-t">3</text><text x="142.0" y="106" className="ov2401-d">011</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2401-b"/><text x="212.0" y="75.0" className="ov2401-t">8</text><text x="212.0" y="106" className="ov2401-d">1000</text><rect x="250" y="50" width="64" height="40" rx="6" className="ov2401-b"/><text x="282.0" y="75.0" className="ov2401-t">48</text><text x="282.0" y="106" className="ov2401-d">110000</text></svg>
          <div className="ov2401-cap">Values 1 3 8 48: the bits used so far are 0</div>
        </div>
        <div className="ov2401-s ov2401-s1">
          <svg viewBox="0 0 340 170" className="ov2401-svg" role="presentation"><rect x="40" y="50" width="64" height="40" rx="6" className="ov2401-h"/><text x="72.0" y="75.0" className="ov2401-t">1</text><rect x="110" y="50" width="64" height="40" rx="6" className="ov2401-h"/><text x="142.0" y="75.0" className="ov2401-t">3</text><text x="170" y="140" className="ov2401-d">shared bit 0: shrink</text></svg>
          <div className="ov2401-cap">Window 1 and 3: bit 0 is shared, so the window must shrink</div>
        </div>
        <div className="ov2401-s ov2401-s2">
          <svg viewBox="0 0 340 170" className="ov2401-svg" role="presentation"><rect x="110" y="100" width="64" height="40" rx="6" className="ov2401-a"/><text x="142.0" y="125.0" className="ov2401-t">8</text><rect x="180" y="100" width="64" height="40" rx="6" className="ov2401-a"/><text x="212.0" y="125.0" className="ov2401-t">48</text><text x="170" y="160" className="ov2401-t">answer 2</text></svg>
          <div className="ov2401-cap">Window 8 and 48 uses different bits: the longest nice subarray has length 2</div>
        </div>
      </div>
      <div className="ov2401-goal">Goal: grow the window while no two elements share a set bit, and shrink from the left when a clash appears</div>
    </div>
  )
}
