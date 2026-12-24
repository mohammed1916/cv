const css = `
.ov2483{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2483-title{font-size:0.9rem;color:var(--text-dim)}
.ov2483-stage{display:grid}
.ov2483-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2483-svg{width:100%;height:auto;max-height:190px}
.ov2483-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2483-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2483-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2483-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2483-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2483-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2483-f{fill:var(--primary)}
.ov2483-p{transform-box:fill-box;transform-origin:center;animation:ov2483-pulse 1.6s ease-in-out infinite}
.ov2483-m{animation:ov2483-mv 2s ease-in-out infinite}
.ov2483-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2483-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2483-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2483-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2483-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2483-s0{animation-name:ov2483-k0}
@keyframes ov2483-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2483-s1{animation-name:ov2483-k1}
@keyframes ov2483-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2483-s2{animation-name:ov2483-k2}
@media (prefers-reduced-motion: reduce){.ov2483-s{animation:none!important;opacity:0}.ov2483-s2{animation:none!important;opacity:1}.ov2483-m,.ov2483-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2483" role="img" aria-label="Minimum Penalty for a Shop: start with every customer penalised and move the closing hour one customer at a time, adjusting the penalty as each customer passes">
      <style>{css}</style>
      <div className="ov2483-title">Minimum Penalty for a Shop</div>
      <div className="ov2483-stage">
        <div className="ov2483-s ov2483-s0">
          <svg viewBox="0 0 340 170" className="ov2483-svg" role="presentation"><rect x="80" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="105.0" y="75.0" className="ov2483-t">Y</text><text x="105.0" y="106" className="ov2483-d">0</text><rect x="136" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="161.0" y="75.0" className="ov2483-t">N</text><text x="161.0" y="106" className="ov2483-d">1</text><rect x="192" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="217.0" y="75.0" className="ov2483-t">Y</text><text x="217.0" y="106" className="ov2483-d">2</text><rect x="248" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="273.0" y="75.0" className="ov2483-t">Y</text><text x="273.0" y="106" className="ov2483-d">3</text></svg>
          <div className="ov2483-cap">Customers arrive Y N Y Y: Y means a penalty if closed, N means a penalty if open</div>
        </div>
        <div className="ov2483-s ov2483-s1">
          <svg viewBox="0 0 340 170" className="ov2483-svg" role="presentation"><rect x="80" y="50" width="50" height="40" rx="6" className="ov2483-h"/><text x="105.0" y="75.0" className="ov2483-t">Y</text><rect x="136" y="50" width="50" height="40" rx="6" className="ov2483-h"/><text x="161.0" y="75.0" className="ov2483-t">N</text><rect x="192" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="217.0" y="75.0" className="ov2483-t">Y</text><rect x="248" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="273.0" y="75.0" className="ov2483-t">Y</text><text x="170" y="140" className="ov2483-d">penalty so far</text></svg>
          <div className="ov2483-cap">Close at hour 2: penalty from the customers before and after</div>
        </div>
        <div className="ov2483-s ov2483-s2">
          <svg viewBox="0 0 340 170" className="ov2483-svg" role="presentation"><rect x="80" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="105.0" y="75.0" className="ov2483-t">Y</text><rect x="136" y="50" width="50" height="40" rx="6" className="ov2483-h"/><text x="161.0" y="75.0" className="ov2483-t">N</text><rect x="192" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="217.0" y="75.0" className="ov2483-t">Y</text><rect x="248" y="50" width="50" height="40" rx="6" className="ov2483-b"/><text x="273.0" y="75.0" className="ov2483-t">Y</text><text x="170" y="160" className="ov2483-t">answer 1</text></svg>
          <div className="ov2483-cap">Minimum penalty is at hour 1 with penalty 2; answer 1</div>
        </div>
      </div>
      <div className="ov2483-goal">Goal: start with every customer penalised and move the closing hour one customer at a time, adjusting the penalty as each customer passes</div>
    </div>
  )
}
