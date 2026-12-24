const css = `
.ov2409{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2409-title{font-size:0.9rem;color:var(--text-dim)}
.ov2409-stage{display:grid}
.ov2409-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2409-svg{width:100%;height:auto;max-height:190px}
.ov2409-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2409-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2409-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2409-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2409-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2409-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2409-f{fill:var(--primary)}
.ov2409-p{transform-box:fill-box;transform-origin:center;animation:ov2409-pulse 1.6s ease-in-out infinite}
.ov2409-m{animation:ov2409-mv 2s ease-in-out infinite}
.ov2409-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2409-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2409-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2409-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2409-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2409-s0{animation-name:ov2409-k0}
@keyframes ov2409-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2409-s1{animation-name:ov2409-k1}
@keyframes ov2409-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2409-s2{animation-name:ov2409-k2}
@media (prefers-reduced-motion: reduce){.ov2409-s{animation:none!important;opacity:0}.ov2409-s2{animation:none!important;opacity:1}.ov2409-m,.ov2409-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2409" role="img" aria-label="Count Days Spent Together: turn each date into a day of the year, then count the days from the later arrival to the earlier departure">
      <style>{css}</style>
      <div className="ov2409-title">Count Days Spent Together</div>
      <div className="ov2409-stage">
        <div className="ov2409-s ov2409-s0">
          <svg viewBox="0 0 340 170" className="ov2409-svg" role="presentation"><rect x="0" y="110" width="0" height="0" rx="3" className="ov2409-b"/><text x="0.0" y="105" className="ov2409-d">0</text><line x1="-6" y1="110" x2="12" y2="110" className="ov2409-l"/><rect x="40" y="60" width="160" height="20" rx="4" className="ov2409-b"/><rect x="110" y="95" width="160" height="20" rx="4" className="ov2409-b"/><text x="120" y="75" className="ov2409-d">Alice 10 to 20</text><text x="190" y="110" className="ov2409-d">Bob 15 to 25</text></svg>
          <div className="ov2409-cap">Alice arrives day 10 and leaves day 20; Bob arrives day 15 and leaves day 25</div>
        </div>
        <div className="ov2409-s ov2409-s1">
          <svg viewBox="0 0 340 170" className="ov2409-svg" role="presentation"><rect x="40" y="60" width="160" height="20" rx="4" className="ov2409-b"/><rect x="110" y="95" width="160" height="20" rx="4" className="ov2409-b"/><rect x="110" y="60" width="70" height="55" rx="4" className="ov2409-h"/><text x="190" y="130" className="ov2409-d">overlap 15 to 20</text></svg>
          <div className="ov2409-cap">Overlap starts at the later arrival (15) and ends at the earlier departure (20)</div>
        </div>
        <div className="ov2409-s ov2409-s2">
          <svg viewBox="0 0 340 170" className="ov2409-svg" role="presentation"><text x="170" y="160" className="ov2409-t">answer 6 days</text></svg>
          <div className="ov2409-cap">Days together: 20 - 15 + 1 = 6</div>
        </div>
      </div>
      <div className="ov2409-goal">Goal: turn each date into a day of the year, then count the days from the later arrival to the earlier departure</div>
    </div>
  )
}
