const css = `
.ov2471{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2471-title{font-size:0.9rem;color:var(--text-dim)}
.ov2471-stage{display:grid}
.ov2471-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2471-svg{width:100%;height:auto;max-height:190px}
.ov2471-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2471-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2471-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2471-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2471-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2471-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2471-f{fill:var(--primary)}
.ov2471-p{transform-box:fill-box;transform-origin:center;animation:ov2471-pulse 1.6s ease-in-out infinite}
.ov2471-m{animation:ov2471-mv 2s ease-in-out infinite}
.ov2471-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2471-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2471-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2471-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2471-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2471-s0{animation-name:ov2471-k0}
@keyframes ov2471-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2471-s1{animation-name:ov2471-k1}
@keyframes ov2471-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2471-s2{animation-name:ov2471-k2}
@media (prefers-reduced-motion: reduce){.ov2471-s{animation:none!important;opacity:0}.ov2471-s2{animation:none!important;opacity:1}.ov2471-m,.ov2471-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2471" role="img" aria-label="Minimum Number of Operations to Sort a Binary Tree by Level: sorting a level by swaps needs one swap per element outside each permutation cycle, so each cycle of length k costs k minus one">
      <style>{css}</style>
      <div className="ov2471-title">Minimum Number of Operations to Sort a Binary Tree by Level</div>
      <div className="ov2471-stage">
        <div className="ov2471-s ov2471-s0">
          <svg viewBox="0 0 340 170" className="ov2471-svg" role="presentation"><rect x="80" y="50" width="50" height="40" rx="6" className="ov2471-b"/><text x="105.0" y="75.0" className="ov2471-t">4</text><rect x="136" y="50" width="50" height="40" rx="6" className="ov2471-b"/><text x="161.0" y="75.0" className="ov2471-t">3</text><rect x="192" y="50" width="50" height="40" rx="6" className="ov2471-b"/><text x="217.0" y="75.0" className="ov2471-t">2</text><rect x="248" y="50" width="50" height="40" rx="6" className="ov2471-b"/><text x="273.0" y="75.0" className="ov2471-t">1</text></svg>
          <div className="ov2471-cap">A level with values 4 3 2 1 that must be sorted increasing</div>
        </div>
        <div className="ov2471-s ov2471-s1">
          <svg viewBox="0 0 340 170" className="ov2471-svg" role="presentation"><rect x="80" y="50" width="50" height="40" rx="6" className="ov2471-h"/><text x="105.0" y="75.0" className="ov2471-t">4</text><rect x="136" y="50" width="50" height="40" rx="6" className="ov2471-h"/><text x="161.0" y="75.0" className="ov2471-t">3</text><rect x="192" y="50" width="50" height="40" rx="6" className="ov2471-h"/><text x="217.0" y="75.0" className="ov2471-t">2</text><rect x="248" y="50" width="50" height="40" rx="6" className="ov2471-h"/><text x="273.0" y="75.0" className="ov2471-t">1</text><text x="170" y="140" className="ov2471-d">cycle of length 4</text></svg>
          <div className="ov2471-cap">Position mapping: 4 to position 3, 1 to position 0 form a cycle of length 4</div>
        </div>
        <div className="ov2471-s ov2471-s2">
          <svg viewBox="0 0 340 170" className="ov2471-svg" role="presentation"><rect x="80" y="100" width="50" height="40" rx="6" className="ov2471-a"/><text x="105.0" y="125.0" className="ov2471-t">1</text><rect x="136" y="100" width="50" height="40" rx="6" className="ov2471-a"/><text x="161.0" y="125.0" className="ov2471-t">2</text><rect x="192" y="100" width="50" height="40" rx="6" className="ov2471-a"/><text x="217.0" y="125.0" className="ov2471-t">3</text><rect x="248" y="100" width="50" height="40" rx="6" className="ov2471-a"/><text x="273.0" y="125.0" className="ov2471-t">4</text><text x="170" y="160" className="ov2471-t">answer 3</text></svg>
          <div className="ov2471-cap">A cycle of length 4 costs 3 swaps: answer 3</div>
        </div>
      </div>
      <div className="ov2471-goal">Goal: sorting a level by swaps needs one swap per element outside each permutation cycle, so each cycle of length k costs k minus one</div>
    </div>
  )
}
