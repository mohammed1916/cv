const css = `
.ov2349{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2349-title{font-size:0.9rem;color:var(--text-dim)}
.ov2349-stage{display:grid}
.ov2349-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2349-svg{width:100%;height:auto;max-height:190px}
.ov2349-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2349-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2349-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2349-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2349-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2349-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2349-f{fill:var(--primary)}
.ov2349-p{transform-box:fill-box;transform-origin:center;animation:ov2349-pulse 1.6s ease-in-out infinite}
.ov2349-m{animation:ov2349-mv 2s ease-in-out infinite}
.ov2349-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2349-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2349-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2349-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2349-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2349-s0{animation-name:ov2349-k0}
@keyframes ov2349-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2349-s1{animation-name:ov2349-k1}
@keyframes ov2349-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2349-s2{animation-name:ov2349-k2}
@media (prefers-reduced-motion: reduce){.ov2349-s{animation:none!important;opacity:0}.ov2349-s2{animation:none!important;opacity:1}.ov2349-m,.ov2349-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2349" role="img" aria-label="Design a Number Container System: track each index's number and the set of indices holding each number, so a change moves one index between two sets">
      <style>{css}</style>
      <div className="ov2349-title">Design a Number Container System</div>
      <div className="ov2349-stage">
        <div className="ov2349-s ov2349-s0">
          <svg viewBox="0 0 340 170" className="ov2349-svg" role="presentation"><text x="170" y="40" className="ov2349-t">index 2 -&gt; 10</text><rect x="40" y="50" width="58" height="40" rx="6" className="ov2349-b"/><text x="69.0" y="75.0" className="ov2349-t">0</text><text x="69.0" y="106" className="ov2349-d">?</text><rect x="104" y="50" width="58" height="40" rx="6" className="ov2349-b"/><text x="133.0" y="75.0" className="ov2349-t">1</text><text x="133.0" y="106" className="ov2349-d">?</text><rect x="168" y="50" width="58" height="40" rx="6" className="ov2349-b"/><text x="197.0" y="75.0" className="ov2349-t">2</text><text x="197.0" y="106" className="ov2349-d">10</text><rect x="232" y="50" width="58" height="40" rx="6" className="ov2349-b"/><text x="261.0" y="75.0" className="ov2349-t">3</text><text x="261.0" y="106" className="ov2349-d">?</text></svg>
          <div className="ov2349-cap">Change index 2 to number 10</div>
        </div>
        <div className="ov2349-s ov2349-s1">
          <svg viewBox="0 0 340 170" className="ov2349-svg" role="presentation"><rect x="110" y="50" width="94" height="40" rx="6" className="ov2349-h"/><text x="157.0" y="75.0" className="ov2349-t">10: 2</text></svg>
          <div className="ov2349-cap">Index sets: 10 now holds {2}</div>
        </div>
        <div className="ov2349-s ov2349-s2">
          <svg viewBox="0 0 340 170" className="ov2349-svg" role="presentation"><rect x="110" y="50" width="94" height="40" rx="6" className="ov2349-b"/><text x="157.0" y="75.0" className="ov2349-t">10: -</text><rect x="210" y="50" width="94" height="40" rx="6" className="ov2349-h"/><text x="257.0" y="75.0" className="ov2349-t">20: 2</text><text x="170" y="130" className="ov2349-d">find returns the smallest index</text></svg>
          <div className="ov2349-cap">Change index 2 to 20: remove 2 from set 10, add it to set 20</div>
        </div>
      </div>
      <div className="ov2349-goal">Goal: track each index's number and the set of indices holding each number, so a change moves one index between two sets</div>
    </div>
  )
}
