const css = `
.ov2449{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2449-title{font-size:0.9rem;color:var(--text-dim)}
.ov2449-stage{display:grid}
.ov2449-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2449-svg{width:100%;height:auto;max-height:190px}
.ov2449-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2449-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2449-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2449-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2449-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2449-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2449-f{fill:var(--primary)}
.ov2449-p{transform-box:fill-box;transform-origin:center;animation:ov2449-pulse 1.6s ease-in-out infinite}
.ov2449-m{animation:ov2449-mv 2s ease-in-out infinite}
.ov2449-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2449-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2449-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2449-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2449-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2449-s0{animation-name:ov2449-k0}
@keyframes ov2449-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2449-s1{animation-name:ov2449-k1}
@keyframes ov2449-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2449-s2{animation-name:ov2449-k2}
@media (prefers-reduced-motion: reduce){.ov2449-s{animation:none!important;opacity:0}.ov2449-s2{animation:none!important;opacity:1}.ov2449-m,.ov2449-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2449" role="img" aria-label="Minimum Number of Operations to Make Arrays Similar: each operation moves two units between elements of the same parity, so match odd and even values separately in sorted order">
      <style>{css}</style>
      <div className="ov2449-title">Minimum Number of Operations to Make Arrays Similar</div>
      <div className="ov2449-stage">
        <div className="ov2449-s ov2449-s0">
          <svg viewBox="0 0 340 170" className="ov2449-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2449-b"/><text x="107.0" y="75.0" className="ov2449-t">8</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2449-b"/><text x="167.0" y="75.0" className="ov2449-t">12</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2449-b"/><text x="227.0" y="75.0" className="ov2449-t">6</text><rect x="80" y="100" width="54" height="40" rx="6" className="ov2449-b"/><text x="107.0" y="125.0" className="ov2449-t">2</text><rect x="140" y="100" width="54" height="40" rx="6" className="ov2449-b"/><text x="167.0" y="125.0" className="ov2449-t">14</text><rect x="200" y="100" width="54" height="40" rx="6" className="ov2449-b"/><text x="227.0" y="125.0" className="ov2449-t">10</text></svg>
          <div className="ov2449-cap">Arrays A = 8 12 6 and B = 2 14 10</div>
        </div>
        <div className="ov2449-s ov2449-s1">
          <svg viewBox="0 0 340 170" className="ov2449-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2449-h"/><text x="107.0" y="75.0" className="ov2449-t">6</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2449-h"/><text x="167.0" y="75.0" className="ov2449-t">8</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2449-h"/><text x="227.0" y="75.0" className="ov2449-t">12</text><rect x="80" y="100" width="54" height="40" rx="6" className="ov2449-h"/><text x="107.0" y="125.0" className="ov2449-t">2</text><rect x="140" y="100" width="54" height="40" rx="6" className="ov2449-h"/><text x="167.0" y="125.0" className="ov2449-t">10</text><rect x="200" y="100" width="54" height="40" rx="6" className="ov2449-h"/><text x="227.0" y="125.0" className="ov2449-t">14</text></svg>
          <div className="ov2449-cap">Split by parity: even values only here, so sort each</div>
        </div>
        <div className="ov2449-s ov2449-s2">
          <svg viewBox="0 0 340 170" className="ov2449-svg" role="presentation"><text x="170" y="150" className="ov2449-d">pair sorted values</text><rect x="130" y="10" width="84" height="40" rx="6" className="ov2449-a"/><text x="172.0" y="35.0" className="ov2449-t">answer 3</text></svg>
          <div className="ov2449-cap">Pair in sorted order: total excess divided by 2 gives the operations</div>
        </div>
      </div>
      <div className="ov2449-goal">Goal: each operation moves two units between elements of the same parity, so match odd and even values separately in sorted order</div>
    </div>
  )
}
