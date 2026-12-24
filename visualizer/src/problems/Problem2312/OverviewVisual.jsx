const css = `
.ov2312{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2312-title{font-size:0.9rem;color:var(--text-dim)}
.ov2312-stage{display:grid}
.ov2312-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2312-svg{width:100%;height:auto;max-height:190px}
.ov2312-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2312-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2312-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2312-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2312-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2312-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2312-f{fill:var(--primary)}
.ov2312-p{transform-box:fill-box;transform-origin:center;animation:ov2312-pulse 1.6s ease-in-out infinite}
.ov2312-m{animation:ov2312-mv 2s ease-in-out infinite}
.ov2312-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2312-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2312-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2312-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2312-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2312-s0{animation-name:ov2312-k0}
@keyframes ov2312-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2312-s1{animation-name:ov2312-k1}
@keyframes ov2312-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2312-s2{animation-name:ov2312-k2}
@media (prefers-reduced-motion: reduce){.ov2312-s{animation:none!important;opacity:0}.ov2312-s2{animation:none!important;opacity:1}.ov2312-m,.ov2312-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2312" role="img" aria-label="Selling Pieces of Wood: a sub-board is worth its best single piece or its best cut into two smaller boards, computed from small sizes upward">
      <style>{css}</style>
      <div className="ov2312-title">Selling Pieces of Wood</div>
      <div className="ov2312-stage">
        <div className="ov2312-s ov2312-s0">
          <svg viewBox="0 0 340 180" className="ov2312-svg" role="presentation"><rect x="60" y="124" width="60" height="36" rx="3" className="ov2312-b"/><text x="90.0" y="119" className="ov2312-d">3</text><text x="90.0" y="174" className="ov2312-d">3x2</text><rect x="140" y="136" width="60" height="24" rx="3" className="ov2312-b"/><text x="170.0" y="131" className="ov2312-d">2</text><text x="170.0" y="174" className="ov2312-d">2x2</text><rect x="220" y="148" width="60" height="12" rx="3" className="ov2312-b"/><text x="250.0" y="143" className="ov2312-d">1</text><text x="250.0" y="174" className="ov2312-d">1x1</text><line x1="54" y1="160" x2="300" y2="160" className="ov2312-l"/></svg>
          <div className="ov2312-cap">A 3 by 2 board: a piece of 2 by 2 is worth its listed price</div>
        </div>
        <div className="ov2312-s ov2312-s1">
          <svg viewBox="0 0 340 180" className="ov2312-svg" role="presentation"><rect x="60" y="124" width="60" height="36" rx="3" className="ov2312-h"/><text x="90.0" y="119" className="ov2312-d">3</text><text x="90.0" y="174" className="ov2312-d">3x2</text><rect x="140" y="136" width="60" height="24" rx="3" className="ov2312-b"/><text x="170.0" y="131" className="ov2312-d">2</text><text x="170.0" y="174" className="ov2312-d">2x2</text><rect x="220" y="148" width="60" height="12" rx="3" className="ov2312-h"/><text x="250.0" y="143" className="ov2312-d">1</text><text x="250.0" y="174" className="ov2312-d">1x1</text><line x1="54" y1="160" x2="300" y2="160" className="ov2312-l"/></svg>
          <div className="ov2312-cap">Cut the board in two: left 2 by 2 and right 1 by 2 sum to a better value</div>
        </div>
        <div className="ov2312-s ov2312-s2">
          <svg viewBox="0 0 340 180" className="ov2312-svg" role="presentation"><rect x="60" y="124" width="60" height="36" rx="3" className="ov2312-b"/><text x="90.0" y="119" className="ov2312-d">3</text><rect x="140" y="112" width="60" height="48" rx="3" className="ov2312-h"/><text x="170.0" y="107" className="ov2312-d">4</text><rect x="220" y="136" width="60" height="24" rx="3" className="ov2312-b"/><text x="250.0" y="131" className="ov2312-d">2</text><line x1="54" y1="160" x2="300" y2="160" className="ov2312-l"/><text x="170" y="60" className="ov2312-t">best = 4</text></svg>
          <div className="ov2312-cap">Value of the whole board is the best of its direct piece and every cut</div>
        </div>
      </div>
      <div className="ov2312-goal">Goal: a sub-board is worth its best single piece or its best cut into two smaller boards, computed from small sizes upward</div>
    </div>
  )
}
