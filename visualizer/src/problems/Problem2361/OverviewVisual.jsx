const css = `
.ov2361{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2361-title{font-size:0.9rem;color:var(--text-dim)}
.ov2361-stage{display:grid}
.ov2361-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2361-svg{width:100%;height:auto;max-height:190px}
.ov2361-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2361-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2361-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2361-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2361-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2361-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2361-f{fill:var(--primary)}
.ov2361-p{transform-box:fill-box;transform-origin:center;animation:ov2361-pulse 1.6s ease-in-out infinite}
.ov2361-m{animation:ov2361-mv 2s ease-in-out infinite}
.ov2361-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2361-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2361-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2361-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2361-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2361-s0{animation-name:ov2361-k0}
@keyframes ov2361-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2361-s1{animation-name:ov2361-k1}
@keyframes ov2361-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2361-s2{animation-name:ov2361-k2}
@media (prefers-reduced-motion: reduce){.ov2361-s{animation:none!important;opacity:0}.ov2361-s2{animation:none!important;opacity:1}.ov2361-m,.ov2361-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2361" role="img" aria-label="Minimum Costs Using the Train Line: track the cheapest cost on each line at every stop; switching to express costs once and switching back is free">
      <style>{css}</style>
      <div className="ov2361-title">Minimum Costs Using the Train Line</div>
      <div className="ov2361-stage">
        <div className="ov2361-s ov2361-s0">
          <svg viewBox="0 0 340 170" className="ov2361-svg" role="presentation"><rect x="60" y="50" width="64" height="40" rx="6" className="ov2361-b"/><text x="92.0" y="75.0" className="ov2361-t">r1</text><text x="92.0" y="106" className="ov2361-d">stop 1</text><rect x="130" y="50" width="64" height="40" rx="6" className="ov2361-b"/><text x="162.0" y="75.0" className="ov2361-t">r2</text><text x="162.0" y="106" className="ov2361-d">stop 2</text><rect x="200" y="50" width="64" height="40" rx="6" className="ov2361-b"/><text x="232.0" y="75.0" className="ov2361-t">r3</text><text x="232.0" y="106" className="ov2361-d">stop 3</text><rect x="60" y="100" width="64" height="40" rx="6" className="ov2361-b"/><text x="92.0" y="125.0" className="ov2361-t">e1</text><rect x="130" y="100" width="64" height="40" rx="6" className="ov2361-b"/><text x="162.0" y="125.0" className="ov2361-t">e2</text><rect x="200" y="100" width="64" height="40" rx="6" className="ov2361-b"/><text x="232.0" y="125.0" className="ov2361-t">e3</text></svg>
          <div className="ov2361-cap">Two lines: regular and express; a stop may switch lines at a cost</div>
        </div>
        <div className="ov2361-s ov2361-s1">
          <svg viewBox="0 0 340 170" className="ov2361-svg" role="presentation"><rect x="60" y="50" width="64" height="40" rx="6" className="ov2361-h"/><text x="92.0" y="75.0" className="ov2361-t">r1</text><rect x="130" y="50" width="64" height="40" rx="6" className="ov2361-h"/><text x="162.0" y="75.0" className="ov2361-t">r2</text><rect x="200" y="50" width="64" height="40" rx="6" className="ov2361-h"/><text x="232.0" y="75.0" className="ov2361-t">r3</text><rect x="60" y="100" width="64" height="40" rx="6" className="ov2361-b"/><text x="92.0" y="125.0" className="ov2361-t">e1</text><rect x="130" y="100" width="64" height="40" rx="6" className="ov2361-b"/><text x="162.0" y="125.0" className="ov2361-t">e2</text><rect x="200" y="100" width="64" height="40" rx="6" className="ov2361-b"/><text x="232.0" y="125.0" className="ov2361-t">e3</text></svg>
          <div className="ov2361-cap">Best cost on regular at each stop; express pays its switch once</div>
        </div>
        <div className="ov2361-s ov2361-s2">
          <svg viewBox="0 0 340 170" className="ov2361-svg" role="presentation"><rect x="60" y="50" width="64" height="40" rx="6" className="ov2361-b"/><text x="92.0" y="75.0" className="ov2361-t">r1</text><rect x="130" y="50" width="64" height="40" rx="6" className="ov2361-b"/><text x="162.0" y="75.0" className="ov2361-t">r2</text><rect x="200" y="50" width="64" height="40" rx="6" className="ov2361-b"/><text x="232.0" y="75.0" className="ov2361-t">r3</text><rect x="60" y="100" width="64" height="40" rx="6" className="ov2361-b"/><text x="92.0" y="125.0" className="ov2361-t">e1</text><rect x="130" y="100" width="64" height="40" rx="6" className="ov2361-b"/><text x="162.0" y="125.0" className="ov2361-t">e2</text><rect x="200" y="100" width="64" height="40" rx="6" className="ov2361-a"/><text x="232.0" y="125.0" className="ov2361-t">e3</text><text x="170" y="160" className="ov2361-t">minimum at the last stop</text></svg>
          <div className="ov2361-cap">Stop 3 keeps the cheaper of the two lines</div>
        </div>
      </div>
      <div className="ov2361-goal">Goal: track the cheapest cost on each line at every stop; switching to express costs once and switching back is free</div>
    </div>
  )
}
