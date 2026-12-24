const css = `
.ov2442{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2442-title{font-size:0.9rem;color:var(--text-dim)}
.ov2442-stage{display:grid}
.ov2442-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2442-svg{width:100%;height:auto;max-height:190px}
.ov2442-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2442-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2442-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2442-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2442-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2442-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2442-f{fill:var(--primary)}
.ov2442-p{transform-box:fill-box;transform-origin:center;animation:ov2442-pulse 1.6s ease-in-out infinite}
.ov2442-m{animation:ov2442-mv 2s ease-in-out infinite}
.ov2442-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2442-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2442-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2442-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2442-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2442-s0{animation-name:ov2442-k0}
@keyframes ov2442-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2442-s1{animation-name:ov2442-k1}
@keyframes ov2442-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2442-s2{animation-name:ov2442-k2}
@media (prefers-reduced-motion: reduce){.ov2442-s{animation:none!important;opacity:0}.ov2442-s2{animation:none!important;opacity:1}.ov2442-m,.ov2442-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2442" role="img" aria-label="Count Number of Distinct Integers After Reverse Operations: add each number and its digit reversal to a hash set; the set size is the count of distinct integers">
      <style>{css}</style>
      <div className="ov2442-title">Count Number of Distinct Integers After Reverse Operations</div>
      <div className="ov2442-stage">
        <div className="ov2442-s ov2442-s0">
          <svg viewBox="0 0 340 170" className="ov2442-svg" role="presentation"><rect x="110" y="50" width="64" height="40" rx="6" className="ov2442-b"/><text x="142.0" y="75.0" className="ov2442-t">12</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2442-b"/><text x="212.0" y="75.0" className="ov2442-t">21</text></svg>
          <div className="ov2442-cap">Numbers 12 and 21: add each one to a set</div>
        </div>
        <div className="ov2442-s ov2442-s1">
          <svg viewBox="0 0 340 170" className="ov2442-svg" role="presentation"><rect x="110" y="50" width="64" height="40" rx="6" className="ov2442-h"/><text x="142.0" y="75.0" className="ov2442-t">12</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2442-h"/><text x="212.0" y="75.0" className="ov2442-t">21</text><text x="170" y="140" className="ov2442-d">reversal adds nothing new</text></svg>
          <div className="ov2442-cap">Reversal of 12 is 21, already in the set</div>
        </div>
        <div className="ov2442-s ov2442-s2">
          <svg viewBox="0 0 340 170" className="ov2442-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2442-a"/><text x="177.0" y="135.0" className="ov2442-t">2</text><text x="170" y="160" className="ov2442-t">answer 2</text></svg>
          <div className="ov2442-cap">Set holds two distinct integers: answer 2</div>
        </div>
      </div>
      <div className="ov2442-goal">Goal: add each number and its digit reversal to a hash set; the set size is the count of distinct integers</div>
    </div>
  )
}
