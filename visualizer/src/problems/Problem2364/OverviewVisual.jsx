const css = `
.ov2364{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2364-title{font-size:0.9rem;color:var(--text-dim)}
.ov2364-stage{display:grid}
.ov2364-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2364-svg{width:100%;height:auto;max-height:190px}
.ov2364-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2364-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2364-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2364-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2364-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2364-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2364-f{fill:var(--primary)}
.ov2364-p{transform-box:fill-box;transform-origin:center;animation:ov2364-pulse 1.6s ease-in-out infinite}
.ov2364-m{animation:ov2364-mv 2s ease-in-out infinite}
.ov2364-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2364-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2364-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2364-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2364-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2364-s0{animation-name:ov2364-k0}
@keyframes ov2364-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2364-s1{animation-name:ov2364-k1}
@keyframes ov2364-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2364-s2{animation-name:ov2364-k2}
@media (prefers-reduced-motion: reduce){.ov2364-s{animation:none!important;opacity:0}.ov2364-s2{animation:none!important;opacity:1}.ov2364-m,.ov2364-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2364" role="img" aria-label="Count Number of Bad Pairs: good pairs share nums[i] minus i, so count each key and subtract the same-key pairs from all pairs">
      <style>{css}</style>
      <div className="ov2364-title">Count Number of Bad Pairs</div>
      <div className="ov2364-stage">
        <div className="ov2364-s ov2364-s0">
          <svg viewBox="0 0 340 170" className="ov2364-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2364-b"/><text x="87.0" y="75.0" className="ov2364-t">1</text><text x="87.0" y="106" className="ov2364-d">1</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2364-b"/><text x="147.0" y="75.0" className="ov2364-t">2</text><text x="147.0" y="106" className="ov2364-d">1</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2364-b"/><text x="207.0" y="75.0" className="ov2364-t">3</text><text x="207.0" y="106" className="ov2364-d">1</text><rect x="240" y="50" width="54" height="40" rx="6" className="ov2364-b"/><text x="267.0" y="75.0" className="ov2364-t">5</text><text x="267.0" y="106" className="ov2364-d">2</text></svg>
          <div className="ov2364-cap">Values 1 2 3 5: keys nums[i] minus i are 1, 1, 1, 2</div>
        </div>
        <div className="ov2364-s ov2364-s1">
          <svg viewBox="0 0 340 170" className="ov2364-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2364-h"/><text x="87.0" y="75.0" className="ov2364-t">1</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2364-h"/><text x="147.0" y="75.0" className="ov2364-t">1</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2364-h"/><text x="207.0" y="75.0" className="ov2364-t">1</text><rect x="240" y="50" width="54" height="40" rx="6" className="ov2364-b"/><text x="267.0" y="75.0" className="ov2364-t">2</text><text x="170" y="140" className="ov2364-d">3 good pairs</text></svg>
          <div className="ov2364-cap">Key 1 appears three times: three same-key pairs are good</div>
        </div>
        <div className="ov2364-s ov2364-s2">
          <svg viewBox="0 0 340 170" className="ov2364-svg" role="presentation"><text x="170" y="100" className="ov2364-t">6 - 3 = 3</text></svg>
          <div className="ov2364-cap">All 6 pairs minus 3 good pairs = 3 bad pairs</div>
        </div>
      </div>
      <div className="ov2364-goal">Goal: good pairs share nums[i] minus i, so count each key and subtract the same-key pairs from all pairs</div>
    </div>
  )
}
