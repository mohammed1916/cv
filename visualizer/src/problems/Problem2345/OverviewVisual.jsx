const css = `
.ov2345{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2345-title{font-size:0.9rem;color:var(--text-dim)}
.ov2345-stage{display:grid}
.ov2345-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2345-svg{width:100%;height:auto;max-height:190px}
.ov2345-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2345-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2345-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2345-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2345-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2345-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2345-f{fill:var(--primary)}
.ov2345-p{transform-box:fill-box;transform-origin:center;animation:ov2345-pulse 1.6s ease-in-out infinite}
.ov2345-m{animation:ov2345-mv 2s ease-in-out infinite}
.ov2345-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2345-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2345-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2345-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2345-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2345-s0{animation-name:ov2345-k0}
@keyframes ov2345-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2345-s1{animation-name:ov2345-k1}
@keyframes ov2345-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2345-s2{animation-name:ov2345-k2}
@media (prefers-reduced-motion: reduce){.ov2345-s{animation:none!important;opacity:0}.ov2345-s2{animation:none!important;opacity:1}.ov2345-m,.ov2345-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2345" role="img" aria-label="Finding the Number of Visible Mountains: each peak covers a ground interval; a mountain is hidden when another interval contains its own, identical peaks included">
      <style>{css}</style>
      <div className="ov2345-title">Finding the Number of Visible Mountains</div>
      <div className="ov2345-stage">
        <div className="ov2345-s ov2345-s0">
          <svg viewBox="0 0 340 170" className="ov2345-svg" role="presentation"><text x="170" y="50" className="ov2345-d">mountains on a line</text><line x1="40" y1="120" x2="300" y2="120" className="ov2345-l"/><rect x="60" y="90" width="200" height="30" rx="6" className="ov2345-b"/><rect x="110" y="110" width="100" height="10" rx="4" className="ov2345-h"/></svg>
          <div className="ov2345-cap">Peaks as intervals on the ground: [1,5] and [2,4]</div>
        </div>
        <div className="ov2345-s ov2345-s1">
          <svg viewBox="0 0 340 170" className="ov2345-svg" role="presentation"><line x1="40" y1="120" x2="300" y2="120" className="ov2345-l"/><rect x="60" y="90" width="200" height="30" rx="6" className="ov2345-h"/><rect x="110" y="110" width="100" height="10" rx="4" className="ov2345-f"/><text x="170" y="150" className="ov2345-d">hidden</text></svg>
          <div className="ov2345-cap">Interval [2,4] sits inside [1,5]: it is hidden</div>
        </div>
        <div className="ov2345-s ov2345-s2">
          <svg viewBox="0 0 340 170" className="ov2345-svg" role="presentation"><line x1="40" y1="120" x2="300" y2="120" className="ov2345-l"/><rect x="60" y="90" width="200" height="30" rx="6" className="ov2345-a"/><text x="170" y="150" className="ov2345-t">answer 1</text></svg>
          <div className="ov2345-cap">Visible mountains: the outer one only; answer 1</div>
        </div>
      </div>
      <div className="ov2345-goal">Goal: each peak covers a ground interval; a mountain is hidden when another interval contains its own, identical peaks included</div>
    </div>
  )
}
