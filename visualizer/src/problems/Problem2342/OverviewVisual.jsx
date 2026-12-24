const css = `
.ov2342{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2342-title{font-size:0.9rem;color:var(--text-dim)}
.ov2342-stage{display:grid}
.ov2342-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2342-svg{width:100%;height:auto;max-height:190px}
.ov2342-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2342-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2342-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2342-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2342-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2342-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2342-f{fill:var(--primary)}
.ov2342-p{transform-box:fill-box;transform-origin:center;animation:ov2342-pulse 1.6s ease-in-out infinite}
.ov2342-m{animation:ov2342-mv 2s ease-in-out infinite}
.ov2342-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2342-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2342-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2342-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2342-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2342-s0{animation-name:ov2342-k0}
@keyframes ov2342-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2342-s1{animation-name:ov2342-k1}
@keyframes ov2342-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2342-s2{animation-name:ov2342-k2}
@media (prefers-reduced-motion: reduce){.ov2342-s{animation:none!important;opacity:0}.ov2342-s2{animation:none!important;opacity:1}.ov2342-m,.ov2342-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2342" role="img" aria-label="Max Sum of a Pair With Equal Sum of Digits: keep the largest number seen for each digit sum so each new number pairs with its best partner in one lookup">
      <style>{css}</style>
      <div className="ov2342-title">Max Sum of a Pair With Equal Sum of Digits</div>
      <div className="ov2342-stage">
        <div className="ov2342-s ov2342-s0">
          <svg viewBox="0 0 340 170" className="ov2342-svg" role="presentation"><rect x="40" y="50" width="64" height="40" rx="6" className="ov2342-b"/><text x="72.0" y="75.0" className="ov2342-t">51</text><text x="72.0" y="106" className="ov2342-d">6</text><rect x="110" y="50" width="64" height="40" rx="6" className="ov2342-b"/><text x="142.0" y="75.0" className="ov2342-t">71</text><text x="142.0" y="106" className="ov2342-d">8</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2342-b"/><text x="212.0" y="75.0" className="ov2342-t">17</text><text x="212.0" y="106" className="ov2342-d">8</text><rect x="250" y="50" width="64" height="40" rx="6" className="ov2342-b"/><text x="282.0" y="75.0" className="ov2342-t">42</text><text x="282.0" y="106" className="ov2342-d">6</text></svg>
          <div className="ov2342-cap">Numbers 51, 71, 17, 42: their digit sums are 6, 8, 8, 6</div>
        </div>
        <div className="ov2342-s ov2342-s1">
          <svg viewBox="0 0 340 170" className="ov2342-svg" role="presentation"><rect x="100" y="50" width="74" height="40" rx="6" className="ov2342-h"/><text x="137.0" y="75.0" className="ov2342-t">51</text><text x="137.0" y="106" className="ov2342-d">sum 6</text><rect x="180" y="50" width="74" height="40" rx="6" className="ov2342-h"/><text x="217.0" y="75.0" className="ov2342-t">71</text><text x="217.0" y="106" className="ov2342-d">sum 8</text></svg>
          <div className="ov2342-cap">Map holds the best number per digit sum: 6 to 51, 8 to 71</div>
        </div>
        <div className="ov2342-s ov2342-s2">
          <svg viewBox="0 0 340 170" className="ov2342-svg" role="presentation"><rect x="150" y="110" width="74" height="40" rx="6" className="ov2342-a"/><text x="187.0" y="135.0" className="ov2342-t">93</text><text x="170" y="160" className="ov2342-t">answer 93</text></svg>
          <div className="ov2342-cap">Pair 17 with 71 (sum 88) and 42 with 51 (sum 93); the best is 93</div>
        </div>
      </div>
      <div className="ov2342-goal">Goal: keep the largest number seen for each digit sum so each new number pairs with its best partner in one lookup</div>
    </div>
  )
}
