const css = `
.ov2417{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2417-title{font-size:0.9rem;color:var(--text-dim)}
.ov2417-stage{display:grid}
.ov2417-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2417-svg{width:100%;height:auto;max-height:190px}
.ov2417-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2417-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2417-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2417-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2417-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2417-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2417-f{fill:var(--primary)}
.ov2417-p{transform-box:fill-box;transform-origin:center;animation:ov2417-pulse 1.6s ease-in-out infinite}
.ov2417-m{animation:ov2417-mv 2s ease-in-out infinite}
.ov2417-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2417-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2417-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2417-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2417-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2417-s0{animation-name:ov2417-k0}
@keyframes ov2417-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2417-s1{animation-name:ov2417-k1}
@keyframes ov2417-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2417-s2{animation-name:ov2417-k2}
@media (prefers-reduced-motion: reduce){.ov2417-s{animation:none!important;opacity:0}.ov2417-s2{animation:none!important;opacity:1}.ov2417-m,.ov2417-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2417" role="img" aria-label="Closest Fair Integer: check each integer from n upward; it is fair when its odd and even digit counts are equal">
      <style>{css}</style>
      <div className="ov2417-title">Closest Fair Integer</div>
      <div className="ov2417-stage">
        <div className="ov2417-s ov2417-s0">
          <svg viewBox="0 0 340 170" className="ov2417-svg" role="presentation"><rect x="150" y="50" width="54" height="40" rx="6" className="ov2417-b"/><text x="177.0" y="75.0" className="ov2417-t">2</text><text x="170" y="120" className="ov2417-d">1 even, 0 odd</text></svg>
          <div className="ov2417-cap">Start at n = 2: digits 2 (one even digit)</div>
        </div>
        <div className="ov2417-s ov2417-s1">
          <svg viewBox="0 0 340 170" className="ov2417-svg" role="presentation"><rect x="130" y="50" width="54" height="40" rx="6" className="ov2417-h"/><text x="157.0" y="75.0" className="ov2417-t">1</text><rect x="190" y="50" width="54" height="40" rx="6" className="ov2417-h"/><text x="217.0" y="75.0" className="ov2417-t">2</text><text x="170" y="120" className="ov2417-d">fair: 1 odd, 1 even</text></svg>
          <div className="ov2417-cap">Try 3, 4, 5 ... check counts; 12 has one odd and one even digit</div>
        </div>
        <div className="ov2417-s ov2417-s2">
          <svg viewBox="0 0 340 170" className="ov2417-svg" role="presentation"><rect x="140" y="100" width="64" height="40" rx="6" className="ov2417-a"/><text x="172.0" y="125.0" className="ov2417-t">12</text><text x="170" y="160" className="ov2417-t">answer 12</text></svg>
          <div className="ov2417-cap">First fair integer at or above n is 12</div>
        </div>
      </div>
      <div className="ov2417-goal">Goal: check each integer from n upward; it is fair when its odd and even digit counts are equal</div>
    </div>
  )
}
