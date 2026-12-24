const css = `
.ov2438{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2438-title{font-size:0.9rem;color:var(--text-dim)}
.ov2438-stage{display:grid}
.ov2438-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2438-svg{width:100%;height:auto;max-height:190px}
.ov2438-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2438-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2438-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2438-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2438-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2438-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2438-f{fill:var(--primary)}
.ov2438-p{transform-box:fill-box;transform-origin:center;animation:ov2438-pulse 1.6s ease-in-out infinite}
.ov2438-m{animation:ov2438-mv 2s ease-in-out infinite}
.ov2438-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2438-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2438-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2438-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2438-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2438-s0{animation-name:ov2438-k0}
@keyframes ov2438-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2438-s1{animation-name:ov2438-k1}
@keyframes ov2438-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2438-s2{animation-name:ov2438-k2}
@media (prefers-reduced-motion: reduce){.ov2438-s{animation:none!important;opacity:0}.ov2438-s2{animation:none!important;opacity:1}.ov2438-m,.ov2438-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2438" role="img" aria-label="Range Product Queries of Powers: the powers of two that sum to n are its set bits in increasing order; each query multiplies a contiguous slice of them modulo 1e9 plus 7">
      <style>{css}</style>
      <div className="ov2438-title">Range Product Queries of Powers</div>
      <div className="ov2438-stage">
        <div className="ov2438-s ov2438-s0">
          <svg viewBox="0 0 340 170" className="ov2438-svg" role="presentation"><rect x="110" y="50" width="54" height="40" rx="6" className="ov2438-b"/><text x="137.0" y="75.0" className="ov2438-t">2</text><text x="137.0" y="106" className="ov2438-d">2^1</text><rect x="170" y="50" width="54" height="40" rx="6" className="ov2438-b"/><text x="197.0" y="75.0" className="ov2438-t">8</text><text x="197.0" y="106" className="ov2438-d">2^3</text></svg>
          <div className="ov2438-cap">n = 10 in binary 1010: powers 2 and 8</div>
        </div>
        <div className="ov2438-s ov2438-s1">
          <svg viewBox="0 0 340 170" className="ov2438-svg" role="presentation"><rect x="110" y="50" width="54" height="40" rx="6" className="ov2438-h"/><text x="137.0" y="75.0" className="ov2438-t">2</text><rect x="170" y="50" width="54" height="40" rx="6" className="ov2438-h"/><text x="197.0" y="75.0" className="ov2438-t">8</text></svg>
          <div className="ov2438-cap">Powers array in order: 2, 8</div>
        </div>
        <div className="ov2438-s ov2438-s2">
          <svg viewBox="0 0 340 170" className="ov2438-svg" role="presentation"><rect x="110" y="100" width="54" height="40" rx="6" className="ov2438-a"/><text x="137.0" y="125.0" className="ov2438-t">2</text><rect x="170" y="100" width="54" height="40" rx="6" className="ov2438-a"/><text x="197.0" y="125.0" className="ov2438-t">8</text><text x="170" y="160" className="ov2438-t">answer 16</text></svg>
          <div className="ov2438-cap">Query over indices 0 to 1: product 2 times 8 = 16</div>
        </div>
      </div>
      <div className="ov2438-goal">Goal: the powers of two that sum to n are its set bits in increasing order; each query multiplies a contiguous slice of them modulo 1e9 plus 7</div>
    </div>
  )
}
