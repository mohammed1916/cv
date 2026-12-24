const css = `
.ov2327{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2327-title{font-size:0.9rem;color:var(--text-dim)}
.ov2327-stage{display:grid}
.ov2327-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2327-svg{width:100%;height:auto;max-height:190px}
.ov2327-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2327-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2327-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2327-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2327-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2327-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2327-f{fill:var(--primary)}
.ov2327-p{transform-box:fill-box;transform-origin:center;animation:ov2327-pulse 1.6s ease-in-out infinite}
.ov2327-m{animation:ov2327-mv 2s ease-in-out infinite}
.ov2327-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2327-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2327-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2327-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2327-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2327-s0{animation-name:ov2327-k0}
@keyframes ov2327-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2327-s1{animation-name:ov2327-k1}
@keyframes ov2327-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2327-s2{animation-name:ov2327-k2}
@media (prefers-reduced-motion: reduce){.ov2327-s{animation:none!important;opacity:0}.ov2327-s2{animation:none!important;opacity:1}.ov2327-m,.ov2327-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2327" role="img" aria-label="Number of People Aware of a Secret: count new learners each day as a window over earlier days, and drop the people who have forgotten">
      <style>{css}</style>
      <div className="ov2327-title">Number of People Aware of a Secret</div>
      <div className="ov2327-stage">
        <div className="ov2327-s ov2327-s0">
          <svg viewBox="0 0 340 170" className="ov2327-svg" role="presentation"><rect x="20" y="50" width="54" height="40" rx="6" className="ov2327-h"/><text x="47.0" y="75.0" className="ov2327-t">1</text><text x="47.0" y="106" className="ov2327-d">d1</text><rect x="80" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="107.0" y="75.0" className="ov2327-t">0</text><text x="107.0" y="106" className="ov2327-d">d2</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="167.0" y="75.0" className="ov2327-t">0</text><text x="167.0" y="106" className="ov2327-d">d3</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="227.0" y="75.0" className="ov2327-t">0</text><text x="227.0" y="106" className="ov2327-d">d4</text><rect x="260" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="287.0" y="75.0" className="ov2327-t">0</text><text x="287.0" y="106" className="ov2327-d">d5</text></svg>
          <div className="ov2327-cap">Day 1: one person knows the secret</div>
        </div>
        <div className="ov2327-s ov2327-s1">
          <svg viewBox="0 0 340 170" className="ov2327-svg" role="presentation"><rect x="20" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="47.0" y="75.0" className="ov2327-t">1</text><text x="47.0" y="106" className="ov2327-d">d1</text><rect x="80" y="50" width="54" height="40" rx="6" className="ov2327-h"/><text x="107.0" y="75.0" className="ov2327-t">1</text><text x="107.0" y="106" className="ov2327-d">d2</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2327-h"/><text x="167.0" y="75.0" className="ov2327-t">1</text><text x="167.0" y="106" className="ov2327-d">d3</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="227.0" y="75.0" className="ov2327-t">0</text><text x="227.0" y="106" className="ov2327-d">d4</text><rect x="260" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="287.0" y="75.0" className="ov2327-t">0</text><text x="287.0" y="106" className="ov2327-d">d5</text></svg>
          <div className="ov2327-cap">Day 2 and 3: the learner shares with one new person each day</div>
        </div>
        <div className="ov2327-s ov2327-s2">
          <svg viewBox="0 0 340 170" className="ov2327-svg" role="presentation"><rect x="20" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="47.0" y="75.0" className="ov2327-t">1</text><text x="47.0" y="106" className="ov2327-d">d1</text><rect x="80" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="107.0" y="75.0" className="ov2327-t">1</text><text x="107.0" y="106" className="ov2327-d">d2</text><rect x="140" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="167.0" y="75.0" className="ov2327-t">1</text><text x="167.0" y="106" className="ov2327-d">d3</text><rect x="200" y="50" width="54" height="40" rx="6" className="ov2327-h"/><text x="227.0" y="75.0" className="ov2327-t">2</text><text x="227.0" y="106" className="ov2327-d">d4</text><rect x="260" y="50" width="54" height="40" rx="6" className="ov2327-b"/><text x="287.0" y="75.0" className="ov2327-t">0</text><text x="287.0" y="106" className="ov2327-d">d5</text></svg>
          <div className="ov2327-cap">Day 4: the first learner now shares again, and earlier ones are still aware</div>
        </div>
      </div>
      <div className="ov2327-goal">Goal: count new learners each day as a window over earlier days, and drop the people who have forgotten</div>
    </div>
  )
}
