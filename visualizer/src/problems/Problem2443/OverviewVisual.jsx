const css = `
.ov2443{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2443-title{font-size:0.9rem;color:var(--text-dim)}
.ov2443-stage{display:grid}
.ov2443-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2443-svg{width:100%;height:auto;max-height:190px}
.ov2443-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2443-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2443-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2443-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2443-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2443-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2443-f{fill:var(--primary)}
.ov2443-p{transform-box:fill-box;transform-origin:center;animation:ov2443-pulse 1.6s ease-in-out infinite}
.ov2443-m{animation:ov2443-mv 2s ease-in-out infinite}
.ov2443-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2443-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2443-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2443-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2443-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2443-s0{animation-name:ov2443-k0}
@keyframes ov2443-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2443-s1{animation-name:ov2443-k1}
@keyframes ov2443-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2443-s2{animation-name:ov2443-k2}
@media (prefers-reduced-motion: reduce){.ov2443-s{animation:none!important;opacity:0}.ov2443-s2{animation:none!important;opacity:1}.ov2443-m,.ov2443-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2443" role="img" aria-label="Sum of Number and Its Reverse: try each candidate x up to num, reverse its digits, and check whether x plus the reverse equals num">
      <style>{css}</style>
      <div className="ov2443-title">Sum of Number and Its Reverse</div>
      <div className="ov2443-stage">
        <div className="ov2443-s ov2443-s0">
          <svg viewBox="0 0 340 170" className="ov2443-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2443-b"/><text x="107.0" y="75.0" className="ov2443-t">0</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2443-b"/><text x="167.0" y="75.0" className="ov2443-t">1</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2443-b"/><text x="227.0" y="75.0" className="ov2443-t">2</text><rect x="260" y="50" width="54" height="40" rx="6" className="ov2443-b"/><text x="287.0" y="75.0" className="ov2443-t">3</text></svg>
          <div className="ov2443-cap">num = 22: try candidates from 0 upward</div>
        </div>
        <div className="ov2443-s ov2443-s1">
          <svg viewBox="0 0 340 170" className="ov2443-svg" role="presentation"><rect x="110" y="50" width="64" height="40" rx="6" className="ov2443-h"/><text x="142.0" y="75.0" className="ov2443-t">11</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2443-h"/><text x="212.0" y="75.0" className="ov2443-t">+11</text><text x="170" y="140" className="ov2443-d">matches num</text></svg>
          <div className="ov2443-cap">x = 11: reverse 11, sum 11 plus 11 = 22</div>
        </div>
        <div className="ov2443-s ov2443-s2">
          <svg viewBox="0 0 340 170" className="ov2443-svg" role="presentation"><text x="170" y="160" className="ov2443-t">answer true</text></svg>
          <div className="ov2443-cap">Answer true because 11 works</div>
        </div>
      </div>
      <div className="ov2443-goal">Goal: try each candidate x up to num, reverse its digits, and check whether x plus the reverse equals num</div>
    </div>
  )
}
