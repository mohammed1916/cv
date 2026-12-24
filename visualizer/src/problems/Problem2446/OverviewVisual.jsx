const css = `
.ov2446{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2446-title{font-size:0.9rem;color:var(--text-dim)}
.ov2446-stage{display:grid}
.ov2446-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2446-svg{width:100%;height:auto;max-height:190px}
.ov2446-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2446-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2446-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2446-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2446-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2446-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2446-f{fill:var(--primary)}
.ov2446-p{transform-box:fill-box;transform-origin:center;animation:ov2446-pulse 1.6s ease-in-out infinite}
.ov2446-m{animation:ov2446-mv 2s ease-in-out infinite}
.ov2446-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2446-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2446-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2446-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2446-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2446-s0{animation-name:ov2446-k0}
@keyframes ov2446-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2446-s1{animation-name:ov2446-k1}
@keyframes ov2446-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2446-s2{animation-name:ov2446-k2}
@media (prefers-reduced-motion: reduce){.ov2446-s{animation:none!important;opacity:0}.ov2446-s2{animation:none!important;opacity:1}.ov2446-m,.ov2446-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2446" role="img" aria-label="Determine if Two Events Have Conflict: two closed time ranges conflict when each one starts no later than the other one ends">
      <style>{css}</style>
      <div className="ov2446-title">Determine if Two Events Have Conflict</div>
      <div className="ov2446-stage">
        <div className="ov2446-s ov2446-s0">
          <svg viewBox="0 0 340 170" className="ov2446-svg" role="presentation"><line x1="30" y1="100" x2="310" y2="100" className="ov2446-l"/><rect x="70" y="80" width="90" height="16" rx="4" className="ov2446-b"/><rect x="130" y="110" width="110" height="16" rx="4" className="ov2446-b"/><text x="170" y="150" className="ov2446-d">1 to 4 and 3 to 5</text></svg>
          <div className="ov2446-cap">Event 1 runs 1 to 4; event 2 runs 3 to 5 on a time line</div>
        </div>
        <div className="ov2446-s ov2446-s1">
          <svg viewBox="0 0 340 170" className="ov2446-svg" role="presentation"><line x1="30" y1="100" x2="310" y2="100" className="ov2446-l"/><rect x="70" y="80" width="90" height="16" rx="4" className="ov2446-b"/><rect x="130" y="110" width="110" height="16" rx="4" className="ov2446-b"/><rect x="130" y="75" width="30" height="50" rx="4" className="ov2446-h"/><text x="170" y="150" className="ov2446-d">overlap found</text></svg>
          <div className="ov2446-cap">Overlap from 3 to 4: start of each is not after the other's end</div>
        </div>
        <div className="ov2446-s ov2446-s2">
          <svg viewBox="0 0 340 170" className="ov2446-svg" role="presentation"><text x="170" y="130" className="ov2446-t">answer true</text></svg>
          <div className="ov2446-cap">Conflict is true</div>
        </div>
      </div>
      <div className="ov2446-goal">Goal: two closed time ranges conflict when each one starts no later than the other one ends</div>
    </div>
  )
}
