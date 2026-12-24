const css = `
.ov2427{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2427-title{font-size:0.9rem;color:var(--text-dim)}
.ov2427-stage{display:grid}
.ov2427-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2427-svg{width:100%;height:auto;max-height:190px}
.ov2427-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2427-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2427-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2427-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2427-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2427-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2427-f{fill:var(--primary)}
.ov2427-p{transform-box:fill-box;transform-origin:center;animation:ov2427-pulse 1.6s ease-in-out infinite}
.ov2427-m{animation:ov2427-mv 2s ease-in-out infinite}
.ov2427-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2427-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2427-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2427-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2427-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2427-s0{animation-name:ov2427-k0}
@keyframes ov2427-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2427-s1{animation-name:ov2427-k1}
@keyframes ov2427-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2427-s2{animation-name:ov2427-k2}
@media (prefers-reduced-motion: reduce){.ov2427-s{animation:none!important;opacity:0}.ov2427-s2{animation:none!important;opacity:1}.ov2427-m,.ov2427-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2427" role="img" aria-label="Number of Common Factors: every common factor is at most the smaller of the two numbers, so test each candidate up to that bound">
      <style>{css}</style>
      <div className="ov2427-title">Number of Common Factors</div>
      <div className="ov2427-stage">
        <div className="ov2427-s ov2427-s0">
          <svg viewBox="0 0 340 170" className="ov2427-svg" role="presentation"><rect x="40" y="50" width="42" height="40" rx="6" className="ov2427-b"/><text x="61.0" y="75.0" className="ov2427-t">1</text><rect x="88" y="50" width="42" height="40" rx="6" className="ov2427-b"/><text x="109.0" y="75.0" className="ov2427-t">2</text><rect x="136" y="50" width="42" height="40" rx="6" className="ov2427-b"/><text x="157.0" y="75.0" className="ov2427-t">3</text><rect x="184" y="50" width="42" height="40" rx="6" className="ov2427-b"/><text x="205.0" y="75.0" className="ov2427-t">4</text><rect x="232" y="50" width="42" height="40" rx="6" className="ov2427-b"/><text x="253.0" y="75.0" className="ov2427-t">6</text><rect x="280" y="50" width="42" height="40" rx="6" className="ov2427-b"/><text x="301.0" y="75.0" className="ov2427-t">12</text></svg>
          <div className="ov2427-cap">Numbers 12 and 18: test candidates from 1 to 12</div>
        </div>
        <div className="ov2427-s ov2427-s1">
          <svg viewBox="0 0 340 170" className="ov2427-svg" role="presentation"><rect x="60" y="50" width="42" height="40" rx="6" className="ov2427-h"/><text x="81.0" y="75.0" className="ov2427-t">1</text><rect x="108" y="50" width="42" height="40" rx="6" className="ov2427-h"/><text x="129.0" y="75.0" className="ov2427-t">2</text><rect x="156" y="50" width="42" height="40" rx="6" className="ov2427-h"/><text x="177.0" y="75.0" className="ov2427-t">3</text><rect x="204" y="50" width="42" height="40" rx="6" className="ov2427-h"/><text x="225.0" y="75.0" className="ov2427-t">6</text><text x="170" y="140" className="ov2427-d">divides 12 and 18</text></svg>
          <div className="ov2427-cap">Candidates dividing both: 1, 2, 3, 6</div>
        </div>
        <div className="ov2427-s ov2427-s2">
          <svg viewBox="0 0 340 170" className="ov2427-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2427-a"/><text x="177.0" y="135.0" className="ov2427-t">4</text><text x="170" y="160" className="ov2427-t">answer 4</text></svg>
          <div className="ov2427-cap">Four common factors in total</div>
        </div>
      </div>
      <div className="ov2427-goal">Goal: every common factor is at most the smaller of the two numbers, so test each candidate up to that bound</div>
    </div>
  )
}
