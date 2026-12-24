const css = `
.ov2317{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2317-title{font-size:0.9rem;color:var(--text-dim)}
.ov2317-stage{display:grid}
.ov2317-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2317-svg{width:100%;height:auto;max-height:190px}
.ov2317-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2317-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2317-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2317-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2317-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2317-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2317-f{fill:var(--primary)}
.ov2317-p{transform-box:fill-box;transform-origin:center;animation:ov2317-pulse 1.6s ease-in-out infinite}
.ov2317-m{animation:ov2317-mv 2s ease-in-out infinite}
.ov2317-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2317-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2317-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2317-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2317-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2317-s0{animation-name:ov2317-k0}
@keyframes ov2317-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2317-s1{animation-name:ov2317-k1}
@keyframes ov2317-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2317-s2{animation-name:ov2317-k2}
@media (prefers-reduced-motion: reduce){.ov2317-s{animation:none!important;opacity:0}.ov2317-s2{animation:none!important;opacity:1}.ov2317-m,.ov2317-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2317" role="img" aria-label="Maximum XOR After Operations: clearing bits can only remove 1s, so the best reachable XOR keeps every bit that any number has: the OR of all numbers">
      <style>{css}</style>
      <div className="ov2317-title">Maximum XOR After Operations</div>
      <div className="ov2317-stage">
        <div className="ov2317-s ov2317-s0">
          <svg viewBox="0 0 340 170" className="ov2317-svg" role="presentation"><text x="90" y="30" className="ov2317-t">001</text><text x="170" y="30" className="ov2317-t">010</text><text x="250" y="30" className="ov2317-t">100</text></svg>
          <div className="ov2317-cap">Numbers in binary: 001, 010, 100</div>
        </div>
        <div className="ov2317-s ov2317-s1">
          <svg viewBox="0 0 340 170" className="ov2317-svg" role="presentation"><rect x="110" y="70" width="50" height="40" rx="6" className="ov2317-h"/><text x="135.0" y="95.0" className="ov2317-t">1</text><rect x="166" y="70" width="50" height="40" rx="6" className="ov2317-h"/><text x="191.0" y="95.0" className="ov2317-t">1</text><rect x="222" y="70" width="50" height="40" rx="6" className="ov2317-h"/><text x="247.0" y="95.0" className="ov2317-t">1</text><text x="170" y="60" className="ov2317-d">column check</text></svg>
          <div className="ov2317-cap">Column by column, a bit set in any number can be kept</div>
        </div>
        <div className="ov2317-s ov2317-s2">
          <svg viewBox="0 0 340 170" className="ov2317-svg" role="presentation"><rect x="110" y="70" width="50" height="40" rx="6" className="ov2317-a"/><text x="135.0" y="95.0" className="ov2317-t">1</text><rect x="166" y="70" width="50" height="40" rx="6" className="ov2317-a"/><text x="191.0" y="95.0" className="ov2317-t">1</text><rect x="222" y="70" width="50" height="40" rx="6" className="ov2317-a"/><text x="247.0" y="95.0" className="ov2317-t">1</text><text x="170" y="150" className="ov2317-t">answer 7</text></svg>
          <div className="ov2317-cap">OR of all numbers: 111 = 7, the largest reachable XOR</div>
        </div>
      </div>
      <div className="ov2317-goal">Goal: clearing bits can only remove 1s, so the best reachable XOR keeps every bit that any number has: the OR of all numbers</div>
    </div>
  )
}
