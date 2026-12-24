const css = `
.ov2399{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2399-title{font-size:0.9rem;color:var(--text-dim)}
.ov2399-stage{display:grid}
.ov2399-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2399-svg{width:100%;height:auto;max-height:190px}
.ov2399-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2399-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2399-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2399-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2399-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2399-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2399-f{fill:var(--primary)}
.ov2399-p{transform-box:fill-box;transform-origin:center;animation:ov2399-pulse 1.6s ease-in-out infinite}
.ov2399-m{animation:ov2399-mv 2s ease-in-out infinite}
.ov2399-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2399-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2399-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2399-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2399-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2399-s0{animation-name:ov2399-k0}
@keyframes ov2399-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2399-s1{animation-name:ov2399-k1}
@keyframes ov2399-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2399-s2{animation-name:ov2399-k2}
@media (prefers-reduced-motion: reduce){.ov2399-s{animation:none!important;opacity:0}.ov2399-s2{animation:none!important;opacity:1}.ov2399-m,.ov2399-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2399" role="img" aria-label="Check Distances Between Same Letters: remember the first index of each letter, then compare the gap at its second occurrence with the given distance">
      <style>{css}</style>
      <div className="ov2399-title">Check Distances Between Same Letters</div>
      <div className="ov2399-stage">
        <div className="ov2399-s ov2399-s0">
          <svg viewBox="0 0 340 170" className="ov2399-svg" role="presentation"><rect x="30" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="51.0" y="75.0" className="ov2399-t">a</text><text x="51.0" y="106" className="ov2399-d">0</text><rect x="78" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="99.0" y="75.0" className="ov2399-t">b</text><text x="99.0" y="106" className="ov2399-d">1</text><rect x="126" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="147.0" y="75.0" className="ov2399-t">a</text><text x="147.0" y="106" className="ov2399-d">2</text><rect x="174" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="195.0" y="75.0" className="ov2399-t">c</text><text x="195.0" y="106" className="ov2399-d">3</text><rect x="222" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="243.0" y="75.0" className="ov2399-t">c</text><text x="243.0" y="106" className="ov2399-d">4</text><rect x="270" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="291.0" y="75.0" className="ov2399-t">b</text><text x="291.0" y="106" className="ov2399-d">5</text></svg>
          <div className="ov2399-cap">String abaccb: the letter a appears at 0 and 2</div>
        </div>
        <div className="ov2399-s ov2399-s1">
          <svg viewBox="0 0 340 170" className="ov2399-svg" role="presentation"><rect x="30" y="50" width="42" height="40" rx="6" className="ov2399-h"/><text x="51.0" y="75.0" className="ov2399-t">a</text><rect x="78" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="99.0" y="75.0" className="ov2399-t">b</text><rect x="126" y="50" width="42" height="40" rx="6" className="ov2399-h"/><text x="147.0" y="75.0" className="ov2399-t">a</text><rect x="174" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="195.0" y="75.0" className="ov2399-t">c</text><rect x="222" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="243.0" y="75.0" className="ov2399-t">c</text><rect x="270" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="291.0" y="75.0" className="ov2399-t">b</text></svg>
          <div className="ov2399-cap">Gap for a: index 2 minus 0 is 2, which must equal the required distance</div>
        </div>
        <div className="ov2399-s ov2399-s2">
          <svg viewBox="0 0 340 170" className="ov2399-svg" role="presentation"><rect x="30" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="51.0" y="75.0" className="ov2399-t">a</text><rect x="78" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="99.0" y="75.0" className="ov2399-t">b</text><rect x="126" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="147.0" y="75.0" className="ov2399-t">a</text><rect x="174" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="195.0" y="75.0" className="ov2399-t">c</text><rect x="222" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="243.0" y="75.0" className="ov2399-t">c</text><rect x="270" y="50" width="42" height="40" rx="6" className="ov2399-b"/><text x="291.0" y="75.0" className="ov2399-t">b</text><text x="170" y="150" className="ov2399-t">answer true</text></svg>
          <div className="ov2399-cap">Every letter's gap is checked the same way: result true</div>
        </div>
      </div>
      <div className="ov2399-goal">Goal: remember the first index of each letter, then compare the gap at its second occurrence with the given distance</div>
    </div>
  )
}
