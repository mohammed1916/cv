const css = `
.ov2429{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2429-title{font-size:0.9rem;color:var(--text-dim)}
.ov2429-stage{display:grid}
.ov2429-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2429-svg{width:100%;height:auto;max-height:190px}
.ov2429-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2429-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2429-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2429-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2429-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2429-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2429-f{fill:var(--primary)}
.ov2429-p{transform-box:fill-box;transform-origin:center;animation:ov2429-pulse 1.6s ease-in-out infinite}
.ov2429-m{animation:ov2429-mv 2s ease-in-out infinite}
.ov2429-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2429-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2429-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2429-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2429-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2429-s0{animation-name:ov2429-k0}
@keyframes ov2429-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2429-s1{animation-name:ov2429-k1}
@keyframes ov2429-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2429-s2{animation-name:ov2429-k2}
@media (prefers-reduced-motion: reduce){.ov2429-s{animation:none!important;opacity:0}.ov2429-s2{animation:none!important;opacity:1}.ov2429-m,.ov2429-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2429" role="img" aria-label="Minimize XOR: match num1 bits from the top while the set-bit budget lasts, then fill the lowest free positions">
      <style>{css}</style>
      <div className="ov2429-title">Minimize XOR</div>
      <div className="ov2429-stage">
        <div className="ov2429-s ov2429-s0">
          <svg viewBox="0 0 340 170" className="ov2429-svg" role="presentation"><rect x="110" y="50" width="50" height="40" rx="6" className="ov2429-b"/><text x="135.0" y="75.0" className="ov2429-t">1</text><rect x="166" y="50" width="50" height="40" rx="6" className="ov2429-b"/><text x="191.0" y="75.0" className="ov2429-t">0</text><rect x="222" y="50" width="50" height="40" rx="6" className="ov2429-b"/><text x="247.0" y="75.0" className="ov2429-t">1</text><text x="170" y="120" className="ov2429-d">target bits 2</text></svg>
          <div className="ov2429-cap">num1 has 3 set bits; num2 = 5 has 2 set bits to match</div>
        </div>
        <div className="ov2429-s ov2429-s1">
          <svg viewBox="0 0 340 170" className="ov2429-svg" role="presentation"><rect x="110" y="50" width="50" height="40" rx="6" className="ov2429-h"/><text x="135.0" y="75.0" className="ov2429-t">1</text><rect x="166" y="50" width="50" height="40" rx="6" className="ov2429-b"/><text x="191.0" y="75.0" className="ov2429-t">0</text><rect x="222" y="50" width="50" height="40" rx="6" className="ov2429-h"/><text x="247.0" y="75.0" className="ov2429-t">1</text><text x="170" y="120" className="ov2429-d">budget spent</text></svg>
          <div className="ov2429-cap">Keep the set bits of num1 as possible: 2 of its bits are used</div>
        </div>
        <div className="ov2429-s ov2429-s2">
          <svg viewBox="0 0 340 170" className="ov2429-svg" role="presentation"><rect x="110" y="50" width="50" height="40" rx="6" className="ov2429-b"/><text x="135.0" y="75.0" className="ov2429-t">0</text><rect x="166" y="50" width="50" height="40" rx="6" className="ov2429-h"/><text x="191.0" y="75.0" className="ov2429-t">1</text><rect x="222" y="50" width="50" height="40" rx="6" className="ov2429-h"/><text x="247.0" y="75.0" className="ov2429-t">1</text><text x="170" y="160" className="ov2429-t">answer 3</text></svg>
          <div className="ov2429-cap">Result has the same number of set bits as num2 and the smallest XOR</div>
        </div>
      </div>
      <div className="ov2429-goal">Goal: match num1 bits from the top while the set-bit budget lasts, then fill the lowest free positions</div>
    </div>
  )
}
