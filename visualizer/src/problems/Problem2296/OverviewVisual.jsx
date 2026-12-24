const css = `
.ov2296{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2296-title{font-size:0.9rem;color:var(--text-dim)}
.ov2296-stage{display:grid}
.ov2296-s{grid-area:1/1;display:grid;gap:6px;animation-duration:12s;animation-iteration-count:infinite}
.ov2296-svg{width:100%;height:auto;max-height:190px}
.ov2296-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2296-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2296-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2296-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2296-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2296-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2296-f{fill:var(--primary)}
.ov2296-p{transform-box:fill-box;transform-origin:center;animation:ov2296-pulse 1.6s ease-in-out infinite}
.ov2296-m{animation:ov2296-mv 2s ease-in-out infinite}
.ov2296-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2296-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2296-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2296-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2296-k0{0%{opacity:1}21.25%{opacity:1}25.00%{opacity:0}100%{opacity:0}}
.ov2296-s0{animation-name:ov2296-k0}
@keyframes ov2296-k1{0%{opacity:0}25.00%{opacity:0}28.75%{opacity:1}46.25%{opacity:1}50.00%{opacity:0}100%{opacity:0}}
.ov2296-s1{animation-name:ov2296-k1}
@keyframes ov2296-k2{0%{opacity:0}50.00%{opacity:0}53.75%{opacity:1}71.25%{opacity:1}75.00%{opacity:0}100%{opacity:0}}
.ov2296-s2{animation-name:ov2296-k2}
@keyframes ov2296-k3{0%{opacity:0}75.00%{opacity:0}78.75%{opacity:1}96.25%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2296-s3{animation-name:ov2296-k3}
@media (prefers-reduced-motion: reduce){.ov2296-s{animation:none!important;opacity:0}.ov2296-s3{animation:none!important;opacity:1}.ov2296-m,.ov2296-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2296" role="img" aria-label="Design a Text Editor: the characters left of the cursor sit on one stack and those right of it sit on another, so moving the cursor moves characters between the stacks">
      <style>{css}</style>
      <div className="ov2296-title">Design a Text Editor</div>
      <div className="ov2296-stage">
        <div className="ov2296-s ov2296-s0">
          <svg viewBox="0 0 340 180" className="ov2296-svg" role="presentation"><text x="90" y="22" className="ov2296-t">left stack</text><text x="250" y="22" className="ov2296-t">right stack</text><rect x="40" y="40" width="34" height="28" rx="6" className="ov2296-b"/><text x="57.0" y="59.0" className="ov2296-t">c</text><rect x="80" y="40" width="34" height="28" rx="6" className="ov2296-b"/><text x="97.0" y="59.0" className="ov2296-t">b</text><rect x="120" y="40" width="34" height="28" rx="6" className="ov2296-b"/><text x="137.0" y="59.0" className="ov2296-t">a</text><rect x="210" y="40" width="34" height="28" rx="6" className="ov2296-b"/><text x="227.0" y="59.0" className="ov2296-t"></text></svg>
          <div className="ov2296-cap">Type abc: the left stack grows, the right stack is empty</div>
        </div>
        <div className="ov2296-s ov2296-s1">
          <svg viewBox="0 0 340 180" className="ov2296-svg" role="presentation"><text x="90" y="22" className="ov2296-t">left stack</text><text x="250" y="22" className="ov2296-t">right stack</text><rect x="40" y="40" width="34" height="28" rx="6" className="ov2296-b"/><text x="57.0" y="59.0" className="ov2296-t">a</text><rect x="210" y="40" width="34" height="28" rx="6" className="ov2296-h"/><text x="227.0" y="59.0" className="ov2296-t">b</text><rect x="250" y="40" width="34" height="28" rx="6" className="ov2296-h"/><text x="267.0" y="59.0" className="ov2296-t">c</text></svg>
          <div className="ov2296-cap">Move cursor left twice: pop c and b onto the right stack</div>
        </div>
        <div className="ov2296-s ov2296-s2">
          <svg viewBox="0 0 340 180" className="ov2296-svg" role="presentation"><text x="90" y="22" className="ov2296-t">left stack</text><text x="250" y="22" className="ov2296-t">right stack</text><rect x="40" y="40" width="34" height="28" rx="6" className="ov2296-b"/><text x="57.0" y="59.0" className="ov2296-t"></text><rect x="210" y="40" width="34" height="28" rx="6" className="ov2296-b"/><text x="227.0" y="59.0" className="ov2296-t">b</text><rect x="250" y="40" width="34" height="28" rx="6" className="ov2296-b"/><text x="267.0" y="59.0" className="ov2296-t">c</text></svg>
          <div className="ov2296-cap">Delete: pop from the left stack; the cursor keeps its place</div>
        </div>
        <div className="ov2296-s ov2296-s3">
          <svg viewBox="0 0 340 180" className="ov2296-svg" role="presentation"><text x="170" y="120" className="ov2296-t">text = left + reversed right</text><rect x="120" y="40" width="34" height="28" rx="6" className="ov2296-h"/><text x="137.0" y="59.0" className="ov2296-t">a</text><rect x="160" y="40" width="34" height="28" rx="6" className="ov2296-h"/><text x="177.0" y="59.0" className="ov2296-t">b</text><rect x="200" y="40" width="34" height="28" rx="6" className="ov2296-h"/><text x="217.0" y="59.0" className="ov2296-t">c</text></svg>
          <div className="ov2296-cap">Result: text is the left stack followed by the reversed right stack</div>
        </div>
      </div>
      <div className="ov2296-goal">Goal: the characters left of the cursor sit on one stack and those right of it sit on another, so moving the cursor moves characters between the stacks</div>
    </div>
  )
}
