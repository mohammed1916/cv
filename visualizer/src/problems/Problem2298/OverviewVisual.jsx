const css = `
.ov2298{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2298-title{font-size:0.9rem;color:var(--text-dim)}
.ov2298-stage{display:grid}
.ov2298-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2298-svg{width:100%;height:auto;max-height:190px}
.ov2298-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2298-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2298-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2298-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2298-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2298-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2298-f{fill:var(--primary)}
.ov2298-p{transform-box:fill-box;transform-origin:center;animation:ov2298-pulse 1.6s ease-in-out infinite}
.ov2298-m{animation:ov2298-mv 2s ease-in-out infinite}
.ov2298-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2298-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2298-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2298-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2298-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2298-s0{animation-name:ov2298-k0}
@keyframes ov2298-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2298-s1{animation-name:ov2298-k1}
@keyframes ov2298-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2298-s2{animation-name:ov2298-k2}
@media (prefers-reduced-motion: reduce){.ov2298-s{animation:none!important;opacity:0}.ov2298-s2{animation:none!important;opacity:1}.ov2298-m,.ov2298-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2298" role="img" aria-label="Tasks Count in the Weekend: every submission is put into one of two groups by its weekday, then each group is counted">
      <style>{css}</style>
      <div className="ov2298-title">Tasks Count in the Weekend</div>
      <div className="ov2298-stage">
        <div className="ov2298-s ov2298-s0">
          <svg viewBox="0 0 340 170" className="ov2298-svg" role="presentation"><rect x="20" y="50" width="54" height="40" rx="6" className="ov2298-b"/><text x="47.0" y="75.0" className="ov2298-t">Sat</text><rect x="80" y="50" width="54" height="40" rx="6" className="ov2298-b"/><text x="107.0" y="75.0" className="ov2298-t">Mon</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2298-b"/><text x="167.0" y="75.0" className="ov2298-t">Sun</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2298-b"/><text x="227.0" y="75.0" className="ov2298-t">Wed</text><rect x="260" y="50" width="54" height="40" rx="6" className="ov2298-b"/><text x="287.0" y="75.0" className="ov2298-t">Sat</text></svg>
          <div className="ov2298-cap">Submissions with a day of the week (invented sample)</div>
        </div>
        <div className="ov2298-s ov2298-s1">
          <svg viewBox="0 0 340 170" className="ov2298-svg" role="presentation"><rect x="20" y="50" width="54" height="40" rx="6" className="ov2298-h"/><text x="47.0" y="75.0" className="ov2298-t">Sat</text><rect x="80" y="50" width="54" height="40" rx="6" className="ov2298-b"/><text x="107.0" y="75.0" className="ov2298-t">Mon</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2298-h"/><text x="167.0" y="75.0" className="ov2298-t">Sun</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2298-b"/><text x="227.0" y="75.0" className="ov2298-t">Wed</text><rect x="260" y="50" width="54" height="40" rx="6" className="ov2298-h"/><text x="287.0" y="75.0" className="ov2298-t">Sat</text></svg>
          <div className="ov2298-cap">Weekend days (Sat, Sun) are highlighted and counted</div>
        </div>
        <div className="ov2298-s ov2298-s2">
          <svg viewBox="0 0 340 170" className="ov2298-svg" role="presentation"><text x="170" y="110" className="ov2298-t">weekend 3   working 2</text><rect x="120" y="120" width="54" height="40" rx="6" className="ov2298-h"/><text x="147.0" y="145.0" className="ov2298-t">3</text><rect x="180" y="120" width="54" height="40" rx="6" className="ov2298-b"/><text x="207.0" y="145.0" className="ov2298-t">2</text></svg>
          <div className="ov2298-cap">Result: weekend count 3, working-day count 2</div>
        </div>
      </div>
      <div className="ov2298-goal">Goal: every submission is put into one of two groups by its weekday, then each group is counted</div>
    </div>
  )
}
