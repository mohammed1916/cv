const css = `
.ov2441{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2441-title{font-size:0.9rem;color:var(--text-dim)}
.ov2441-stage{display:grid}
.ov2441-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2441-svg{width:100%;height:auto;max-height:190px}
.ov2441-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2441-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2441-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2441-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2441-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2441-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2441-f{fill:var(--primary)}
.ov2441-p{transform-box:fill-box;transform-origin:center;animation:ov2441-pulse 1.6s ease-in-out infinite}
.ov2441-m{animation:ov2441-mv 2s ease-in-out infinite}
.ov2441-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2441-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2441-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2441-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2441-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2441-s0{animation-name:ov2441-k0}
@keyframes ov2441-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2441-s1{animation-name:ov2441-k1}
@keyframes ov2441-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2441-s2{animation-name:ov2441-k2}
@media (prefers-reduced-motion: reduce){.ov2441-s{animation:none!important;opacity:0}.ov2441-s2{animation:none!important;opacity:1}.ov2441-m,.ov2441-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2441" role="img" aria-label="Largest Positive Integer That Exists With Its Negative: put every number in a hash set, then check each positive value for its negative partner in one lookup">
      <style>{css}</style>
      <div className="ov2441-title">Largest Positive Integer That Exists With Its Negative</div>
      <div className="ov2441-stage">
        <div className="ov2441-s ov2441-s0">
          <svg viewBox="0 0 340 170" className="ov2441-svg" role="presentation"><rect x="40" y="50" width="50" height="40" rx="6" className="ov2441-b"/><text x="65.0" y="75.0" className="ov2441-t">3</text><rect x="96" y="50" width="50" height="40" rx="6" className="ov2441-b"/><text x="121.0" y="75.0" className="ov2441-t">-1</text><rect x="152" y="50" width="50" height="40" rx="6" className="ov2441-b"/><text x="177.0" y="75.0" className="ov2441-t">1</text><rect x="208" y="50" width="50" height="40" rx="6" className="ov2441-b"/><text x="233.0" y="75.0" className="ov2441-t">-3</text><rect x="264" y="50" width="50" height="40" rx="6" className="ov2441-b"/><text x="289.0" y="75.0" className="ov2441-t">2</text></svg>
          <div className="ov2441-cap">Values 3 -1 1 -3 2: fill the set</div>
        </div>
        <div className="ov2441-s ov2441-s1">
          <svg viewBox="0 0 340 170" className="ov2441-svg" role="presentation"><rect x="100" y="50" width="54" height="40" rx="6" className="ov2441-h"/><text x="127.0" y="75.0" className="ov2441-t">3</text><rect x="160" y="50" width="54" height="40" rx="6" className="ov2441-h"/><text x="187.0" y="75.0" className="ov2441-t">1</text><text x="170" y="140" className="ov2441-d">both partners present</text></svg>
          <div className="ov2441-cap">Check each positive: 3 finds -3, 1 finds -1</div>
        </div>
        <div className="ov2441-s ov2441-s2">
          <svg viewBox="0 0 340 170" className="ov2441-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2441-a"/><text x="177.0" y="135.0" className="ov2441-t">3</text><text x="170" y="160" className="ov2441-t">answer 3</text></svg>
          <div className="ov2441-cap">Largest positive with partner is 3</div>
        </div>
      </div>
      <div className="ov2441-goal">Goal: put every number in a hash set, then check each positive value for its negative partner in one lookup</div>
    </div>
  )
}
