const css = `
.ov2343{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2343-title{font-size:0.9rem;color:var(--text-dim)}
.ov2343-stage{display:grid}
.ov2343-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2343-svg{width:100%;height:auto;max-height:190px}
.ov2343-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2343-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2343-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2343-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2343-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2343-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2343-f{fill:var(--primary)}
.ov2343-p{transform-box:fill-box;transform-origin:center;animation:ov2343-pulse 1.6s ease-in-out infinite}
.ov2343-m{animation:ov2343-mv 2s ease-in-out infinite}
.ov2343-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2343-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2343-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2343-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2343-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2343-s0{animation-name:ov2343-k0}
@keyframes ov2343-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2343-s1{animation-name:ov2343-k1}
@keyframes ov2343-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2343-s2{animation-name:ov2343-k2}
@media (prefers-reduced-motion: reduce){.ov2343-s{animation:none!important;opacity:0}.ov2343-s2{animation:none!important;opacity:1}.ov2343-m,.ov2343-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2343" role="img" aria-label="Query Kth Smallest Trimmed Number: for each query keep only the last digits, sort by the trimmed value and then by index, and return the kth index">
      <style>{css}</style>
      <div className="ov2343-title">Query Kth Smallest Trimmed Number</div>
      <div className="ov2343-stage">
        <div className="ov2343-s ov2343-s0">
          <svg viewBox="0 0 340 170" className="ov2343-svg" role="presentation"><rect x="60" y="50" width="70" height="40" rx="6" className="ov2343-b"/><text x="95.0" y="75.0" className="ov2343-t">102</text><rect x="136" y="50" width="70" height="40" rx="6" className="ov2343-b"/><text x="171.0" y="75.0" className="ov2343-t">473</text><rect x="212" y="50" width="70" height="40" rx="6" className="ov2343-b"/><text x="247.0" y="75.0" className="ov2343-t">251</text></svg>
          <div className="ov2343-cap">Numbers 102, 473, 251 and the query trims to the last 2 digits</div>
        </div>
        <div className="ov2343-s ov2343-s1">
          <svg viewBox="0 0 340 170" className="ov2343-svg" role="presentation"><rect x="60" y="50" width="70" height="40" rx="6" className="ov2343-b"/><text x="95.0" y="75.0" className="ov2343-t">02</text><text x="95.0" y="106" className="ov2343-d">idx 0</text><rect x="136" y="50" width="70" height="40" rx="6" className="ov2343-b"/><text x="171.0" y="75.0" className="ov2343-t">73</text><text x="171.0" y="106" className="ov2343-d">idx 1</text><rect x="212" y="50" width="70" height="40" rx="6" className="ov2343-b"/><text x="247.0" y="75.0" className="ov2343-t">51</text><text x="247.0" y="106" className="ov2343-d">idx 2</text></svg>
          <div className="ov2343-cap">Trimmed values: 02, 73, 51</div>
        </div>
        <div className="ov2343-s ov2343-s2">
          <svg viewBox="0 0 340 170" className="ov2343-svg" role="presentation"><rect x="60" y="50" width="70" height="40" rx="6" className="ov2343-h"/><text x="95.0" y="75.0" className="ov2343-t">0</text><rect x="136" y="50" width="70" height="40" rx="6" className="ov2343-b"/><text x="171.0" y="75.0" className="ov2343-t">2</text><rect x="212" y="50" width="70" height="40" rx="6" className="ov2343-b"/><text x="247.0" y="75.0" className="ov2343-t">1</text><text x="170" y="150" className="ov2343-t">2nd smallest is index 2</text></svg>
          <div className="ov2343-cap">Sorted by trimmed value: 02 (index 0), 51 (index 2), 73 (index 1)</div>
        </div>
      </div>
      <div className="ov2343-goal">Goal: for each query keep only the last digits, sort by the trimmed value and then by index, and return the kth index</div>
    </div>
  )
}
