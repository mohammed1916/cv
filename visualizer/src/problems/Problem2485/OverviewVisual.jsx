const css = `
.ov2485{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2485-title{font-size:0.9rem;color:var(--text-dim)}
.ov2485-stage{display:grid}
.ov2485-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2485-svg{width:100%;height:auto;max-height:190px}
.ov2485-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2485-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2485-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2485-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2485-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2485-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2485-f{fill:var(--primary)}
.ov2485-p{transform-box:fill-box;transform-origin:center;animation:ov2485-pulse 1.6s ease-in-out infinite}
.ov2485-m{animation:ov2485-mv 2s ease-in-out infinite}
.ov2485-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2485-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2485-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2485-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2485-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2485-s0{animation-name:ov2485-k0}
@keyframes ov2485-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2485-s1{animation-name:ov2485-k1}
@keyframes ov2485-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2485-s2{animation-name:ov2485-k2}
@media (prefers-reduced-motion: reduce){.ov2485-s{animation:none!important;opacity:0}.ov2485-s2{animation:none!important;opacity:1}.ov2485-m,.ov2485-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2485" role="img" aria-label="Find the Pivot Integer: walk x from 1 upward, keeping the running sum from the left, and compare it with the sum from x to n">
      <style>{css}</style>
      <div className="ov2485-title">Find the Pivot Integer</div>
      <div className="ov2485-stage">
        <div className="ov2485-s ov2485-s0">
          <svg viewBox="0 0 340 170" className="ov2485-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="37.0" y="75.0" className="ov2485-t">1</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="77.0" y="75.0" className="ov2485-t">2</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="117.0" y="75.0" className="ov2485-t">3</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="157.0" y="75.0" className="ov2485-t">4</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="197.0" y="75.0" className="ov2485-t">5</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="237.0" y="75.0" className="ov2485-t">6</text><rect x="260" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="277.0" y="75.0" className="ov2485-t">7</text><rect x="300" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="317.0" y="75.0" className="ov2485-t">8</text></svg>
          <div className="ov2485-cap">n = 8: test x = 1, 2, ... 6</div>
        </div>
        <div className="ov2485-s ov2485-s1">
          <svg viewBox="0 0 340 170" className="ov2485-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="37.0" y="75.0" className="ov2485-t">1</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="77.0" y="75.0" className="ov2485-t">2</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="117.0" y="75.0" className="ov2485-t">3</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="157.0" y="75.0" className="ov2485-t">4</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2485-b"/><text x="197.0" y="75.0" className="ov2485-t">5</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2485-h"/><text x="237.0" y="75.0" className="ov2485-t">6</text><rect x="20" y="100" width="34" height="40" rx="6" className="ov2485-h"/><text x="37.0" y="125.0" className="ov2485-t">6</text><rect x="60" y="100" width="34" height="40" rx="6" className="ov2485-h"/><text x="77.0" y="125.0" className="ov2485-t">7</text><rect x="100" y="100" width="34" height="40" rx="6" className="ov2485-h"/><text x="117.0" y="125.0" className="ov2485-t">8</text><text x="170" y="160" className="ov2485-d">sums equal</text></svg>
          <div className="ov2485-cap">x = 6: left sum 1 to 6 is 21, right sum 6 to 8 is 21</div>
        </div>
        <div className="ov2485-s ov2485-s2">
          <svg viewBox="0 0 340 170" className="ov2485-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2485-a"/><text x="177.0" y="135.0" className="ov2485-t">6</text><text x="170" y="160" className="ov2485-t">answer 6</text></svg>
          <div className="ov2485-cap">Answer is the pivot 6</div>
        </div>
      </div>
      <div className="ov2485-goal">Goal: walk x from 1 upward, keeping the running sum from the left, and compare it with the sum from x to n</div>
    </div>
  )
}
