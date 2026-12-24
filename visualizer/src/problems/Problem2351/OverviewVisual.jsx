const css = `
.ov2351{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2351-title{font-size:0.9rem;color:var(--text-dim)}
.ov2351-stage{display:grid}
.ov2351-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2351-svg{width:100%;height:auto;max-height:190px}
.ov2351-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2351-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2351-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2351-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2351-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2351-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2351-f{fill:var(--primary)}
.ov2351-p{transform-box:fill-box;transform-origin:center;animation:ov2351-pulse 1.6s ease-in-out infinite}
.ov2351-m{animation:ov2351-mv 2s ease-in-out infinite}
.ov2351-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2351-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2351-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2351-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2351-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2351-s0{animation-name:ov2351-k0}
@keyframes ov2351-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2351-s1{animation-name:ov2351-k1}
@keyframes ov2351-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2351-s2{animation-name:ov2351-k2}
@media (prefers-reduced-motion: reduce){.ov2351-s{animation:none!important;opacity:0}.ov2351-s2{animation:none!important;opacity:1}.ov2351-m,.ov2351-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2351" role="img" aria-label="First Letter to Appear Twice: scan left to right with a set of seen letters; the first letter already in the set is the one whose second copy comes earliest">
      <style>{css}</style>
      <div className="ov2351-title">First Letter to Appear Twice</div>
      <div className="ov2351-stage">
        <div className="ov2351-s ov2351-s0">
          <svg viewBox="0 0 340 170" className="ov2351-svg" role="presentation"><rect x="40" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="59.0" y="75.0" className="ov2351-t">x</text><rect x="84" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="103.0" y="75.0" className="ov2351-t">y</text><rect x="128" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="147.0" y="75.0" className="ov2351-t">z</text><rect x="172" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="191.0" y="75.0" className="ov2351-t">y</text><rect x="216" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="235.0" y="75.0" className="ov2351-t">x</text><rect x="260" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="279.0" y="75.0" className="ov2351-t">q</text><text x="170" y="130" className="ov2351-d">seen: empty</text></svg>
          <div className="ov2351-cap">Scan the word xyzyxq: seen set starts empty</div>
        </div>
        <div className="ov2351-s ov2351-s1">
          <svg viewBox="0 0 340 170" className="ov2351-svg" role="presentation"><rect x="40" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="59.0" y="75.0" className="ov2351-t">x</text><rect x="84" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="103.0" y="75.0" className="ov2351-t">y</text><rect x="128" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="147.0" y="75.0" className="ov2351-t">z</text><rect x="172" y="50" width="38" height="40" rx="6" className="ov2351-h"/><text x="191.0" y="75.0" className="ov2351-t">y</text><rect x="216" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="235.0" y="75.0" className="ov2351-t">x</text><rect x="260" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="279.0" y="75.0" className="ov2351-t">q</text><text x="170" y="130" className="ov2351-d">seen: x, y, z</text></svg>
          <div className="ov2351-cap">x, y, z are added; the next y is already seen</div>
        </div>
        <div className="ov2351-s ov2351-s2">
          <svg viewBox="0 0 340 170" className="ov2351-svg" role="presentation"><rect x="40" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="59.0" y="75.0" className="ov2351-t">x</text><rect x="84" y="50" width="38" height="40" rx="6" className="ov2351-h"/><text x="103.0" y="75.0" className="ov2351-t">y</text><rect x="128" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="147.0" y="75.0" className="ov2351-t">z</text><rect x="172" y="50" width="38" height="40" rx="6" className="ov2351-h"/><text x="191.0" y="75.0" className="ov2351-t">y</text><rect x="216" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="235.0" y="75.0" className="ov2351-t">x</text><rect x="260" y="50" width="38" height="40" rx="6" className="ov2351-b"/><text x="279.0" y="75.0" className="ov2351-t">q</text><text x="170" y="160" className="ov2351-t">answer y</text></svg>
          <div className="ov2351-cap">First repeat is y, so the answer is y</div>
        </div>
      </div>
      <div className="ov2351-goal">Goal: scan left to right with a set of seen letters; the first letter already in the set is the one whose second copy comes earliest</div>
    </div>
  )
}
