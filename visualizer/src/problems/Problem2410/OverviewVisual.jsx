const css = `
.ov2410{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2410-title{font-size:0.9rem;color:var(--text-dim)}
.ov2410-stage{display:grid}
.ov2410-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2410-svg{width:100%;height:auto;max-height:190px}
.ov2410-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2410-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2410-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2410-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2410-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2410-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2410-f{fill:var(--primary)}
.ov2410-p{transform-box:fill-box;transform-origin:center;animation:ov2410-pulse 1.6s ease-in-out infinite}
.ov2410-m{animation:ov2410-mv 2s ease-in-out infinite}
.ov2410-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2410-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2410-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2410-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2410-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2410-s0{animation-name:ov2410-k0}
@keyframes ov2410-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2410-s1{animation-name:ov2410-k1}
@keyframes ov2410-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2410-s2{animation-name:ov2410-k2}
@media (prefers-reduced-motion: reduce){.ov2410-s{animation:none!important;opacity:0}.ov2410-s2{animation:none!important;opacity:1}.ov2410-m,.ov2410-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2410" role="img" aria-label="Maximum Matching of Players With Trainers: sort players and trainers, then let each trainer take the weakest unmatched player they can train">
      <style>{css}</style>
      <div className="ov2410-title">Maximum Matching of Players With Trainers</div>
      <div className="ov2410-stage">
        <div className="ov2410-s ov2410-s0">
          <svg viewBox="0 0 340 170" className="ov2410-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2410-b"/><text x="107.0" y="75.0" className="ov2410-t">4</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2410-b"/><text x="167.0" y="75.0" className="ov2410-t">7</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2410-b"/><text x="227.0" y="75.0" className="ov2410-t">9</text><rect x="80" y="100" width="54" height="40" rx="6" className="ov2410-b"/><text x="107.0" y="125.0" className="ov2410-t">8</text><rect x="140" y="100" width="54" height="40" rx="6" className="ov2410-b"/><text x="167.0" y="125.0" className="ov2410-t">2</text><rect x="200" y="100" width="54" height="40" rx="6" className="ov2410-b"/><text x="227.0" y="125.0" className="ov2410-t">3</text></svg>
          <div className="ov2410-cap">Players 4 7 9 and trainers 8 2 3 (unsorted)</div>
        </div>
        <div className="ov2410-s ov2410-s1">
          <svg viewBox="0 0 340 170" className="ov2410-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2410-b"/><text x="107.0" y="75.0" className="ov2410-t">4</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2410-b"/><text x="167.0" y="75.0" className="ov2410-t">7</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2410-b"/><text x="227.0" y="75.0" className="ov2410-t">9</text><rect x="80" y="100" width="54" height="40" rx="6" className="ov2410-b"/><text x="107.0" y="125.0" className="ov2410-t">2</text><rect x="140" y="100" width="54" height="40" rx="6" className="ov2410-b"/><text x="167.0" y="125.0" className="ov2410-t">3</text><rect x="200" y="100" width="54" height="40" rx="6" className="ov2410-b"/><text x="227.0" y="125.0" className="ov2410-t">8</text></svg>
          <div className="ov2410-cap">Sorted: players 4 7 9; trainers 2 3 8</div>
        </div>
        <div className="ov2410-s ov2410-s2">
          <svg viewBox="0 0 340 170" className="ov2410-svg" role="presentation"><rect x="80" y="50" width="54" height="40" rx="6" className="ov2410-h"/><text x="107.0" y="75.0" className="ov2410-t">4</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2410-b"/><text x="167.0" y="75.0" className="ov2410-t">7</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2410-b"/><text x="227.0" y="75.0" className="ov2410-t">9</text><rect x="80" y="100" width="54" height="40" rx="6" className="ov2410-b"/><text x="107.0" y="125.0" className="ov2410-t">2</text><rect x="140" y="100" width="54" height="40" rx="6" className="ov2410-b"/><text x="167.0" y="125.0" className="ov2410-t">3</text><rect x="200" y="100" width="54" height="40" rx="6" className="ov2410-h"/><text x="227.0" y="125.0" className="ov2410-t">8</text><text x="170" y="160" className="ov2410-t">answer 1</text></svg>
          <div className="ov2410-cap">Trainer 8 takes 4, trainer 3 takes none, trainer 2 takes none: answer 2</div>
        </div>
      </div>
      <div className="ov2410-goal">Goal: sort players and trainers, then let each trainer take the weakest unmatched player they can train</div>
    </div>
  )
}
