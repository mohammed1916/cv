const css = `
.ov2366{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2366-title{font-size:0.9rem;color:var(--text-dim)}
.ov2366-stage{display:grid}
.ov2366-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2366-svg{width:100%;height:auto;max-height:190px}
.ov2366-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2366-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2366-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2366-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2366-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2366-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2366-f{fill:var(--primary)}
.ov2366-p{transform-box:fill-box;transform-origin:center;animation:ov2366-pulse 1.6s ease-in-out infinite}
.ov2366-m{animation:ov2366-mv 2s ease-in-out infinite}
.ov2366-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2366-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2366-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2366-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2366-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2366-s0{animation-name:ov2366-k0}
@keyframes ov2366-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2366-s1{animation-name:ov2366-k1}
@keyframes ov2366-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2366-s2{animation-name:ov2366-k2}
@media (prefers-reduced-motion: reduce){.ov2366-s{animation:none!important;opacity:0}.ov2366-s2{animation:none!important;opacity:1}.ov2366-m,.ov2366-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2366" role="img" aria-label="Minimum Replacements to Sort the Array: scan from the right and split each value into as few parts as possible, keeping each part as large as allowed">
      <style>{css}</style>
      <div className="ov2366-title">Minimum Replacements to Sort the Array</div>
      <div className="ov2366-stage">
        <div className="ov2366-s ov2366-s0">
          <svg viewBox="0 0 340 170" className="ov2366-svg" role="presentation"><rect x="100" y="50" width="64" height="40" rx="6" className="ov2366-b"/><text x="132.0" y="75.0" className="ov2366-t">5</text><rect x="170" y="50" width="64" height="40" rx="6" className="ov2366-b"/><text x="202.0" y="75.0" className="ov2366-t">8</text><rect x="240" y="50" width="64" height="40" rx="6" className="ov2366-b"/><text x="272.0" y="75.0" className="ov2366-t">3</text></svg>
          <div className="ov2366-cap">Array 5 8 3: the 8 is before a smaller 3, so it must be split</div>
        </div>
        <div className="ov2366-s ov2366-s1">
          <svg viewBox="0 0 340 170" className="ov2366-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2366-h"/><text x="85.0" y="75.0" className="ov2366-t">5</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2366-h"/><text x="141.0" y="75.0" className="ov2366-t">4</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2366-h"/><text x="197.0" y="75.0" className="ov2366-t">4</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2366-h"/><text x="253.0" y="75.0" className="ov2366-t">3</text></svg>
          <div className="ov2366-cap">8 becomes two parts of 4 and 4, each at most the 5 before it</div>
        </div>
        <div className="ov2366-s ov2366-s2">
          <svg viewBox="0 0 340 170" className="ov2366-svg" role="presentation"><text x="170" y="130" className="ov2366-t">answer 1</text></svg>
          <div className="ov2366-cap">One replacement is enough: answer 1</div>
        </div>
      </div>
      <div className="ov2366-goal">Goal: scan from the right and split each value into as few parts as possible, keeping each part as large as allowed</div>
    </div>
  )
}
