const css = `
.ov2390{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2390-title{font-size:0.9rem;color:var(--text-dim)}
.ov2390-stage{display:grid}
.ov2390-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2390-svg{width:100%;height:auto;max-height:190px}
.ov2390-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2390-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2390-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2390-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2390-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2390-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2390-f{fill:var(--primary)}
.ov2390-p{transform-box:fill-box;transform-origin:center;animation:ov2390-pulse 1.6s ease-in-out infinite}
.ov2390-m{animation:ov2390-mv 2s ease-in-out infinite}
.ov2390-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2390-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2390-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2390-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2390-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2390-s0{animation-name:ov2390-k0}
@keyframes ov2390-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2390-s1{animation-name:ov2390-k1}
@keyframes ov2390-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2390-s2{animation-name:ov2390-k2}
@media (prefers-reduced-motion: reduce){.ov2390-s{animation:none!important;opacity:0}.ov2390-s2{animation:none!important;opacity:1}.ov2390-m,.ov2390-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2390" role="img" aria-label="Removing Stars From a String: push letters onto a stack and let each star pop the letter nearest to its left">
      <style>{css}</style>
      <div className="ov2390-title">Removing Stars From a String</div>
      <div className="ov2390-stage">
        <div className="ov2390-s ov2390-s0">
          <svg viewBox="0 0 340 170" className="ov2390-svg" role="presentation"><rect x="60" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="79.0" y="75.0" className="ov2390-t">x</text><rect x="104" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="123.0" y="75.0" className="ov2390-t">y</text><rect x="148" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="167.0" y="75.0" className="ov2390-t">*</text><rect x="192" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="211.0" y="75.0" className="ov2390-t">z</text><rect x="236" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="255.0" y="75.0" className="ov2390-t">*</text><rect x="280" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="299.0" y="75.0" className="ov2390-t">w</text></svg>
          <div className="ov2390-cap">String xy*z*w: letters are pushed</div>
        </div>
        <div className="ov2390-s ov2390-s1">
          <svg viewBox="0 0 340 170" className="ov2390-svg" role="presentation"><rect x="60" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="79.0" y="75.0" className="ov2390-t">x</text><rect x="104" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="123.0" y="75.0" className="ov2390-t">y</text><rect x="148" y="50" width="38" height="40" rx="6" className="ov2390-f"/><text x="167.0" y="75.0" className="ov2390-t">*</text><rect x="192" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="211.0" y="75.0" className="ov2390-t">z</text><rect x="236" y="50" width="38" height="40" rx="6" className="ov2390-f"/><text x="255.0" y="75.0" className="ov2390-t">*</text><rect x="280" y="50" width="38" height="40" rx="6" className="ov2390-b"/><text x="299.0" y="75.0" className="ov2390-t">w</text></svg>
          <div className="ov2390-cap">Each star pops the nearest letter: y then z are removed</div>
        </div>
        <div className="ov2390-s ov2390-s2">
          <svg viewBox="0 0 340 170" className="ov2390-svg" role="presentation"><rect x="120" y="100" width="38" height="40" rx="6" className="ov2390-a"/><text x="139.0" y="125.0" className="ov2390-t">x</text><rect x="164" y="100" width="38" height="40" rx="6" className="ov2390-a"/><text x="183.0" y="125.0" className="ov2390-t">w</text><text x="170" y="160" className="ov2390-t">answer xw</text></svg>
          <div className="ov2390-cap">Remaining stack reads xw</div>
        </div>
      </div>
      <div className="ov2390-goal">Goal: push letters onto a stack and let each star pop the letter nearest to its left</div>
    </div>
  )
}
