const css = `
.ov2434{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2434-title{font-size:0.9rem;color:var(--text-dim)}
.ov2434-stage{display:grid}
.ov2434-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2434-svg{width:100%;height:auto;max-height:190px}
.ov2434-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2434-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2434-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2434-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2434-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2434-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2434-f{fill:var(--primary)}
.ov2434-p{transform-box:fill-box;transform-origin:center;animation:ov2434-pulse 1.6s ease-in-out infinite}
.ov2434-m{animation:ov2434-mv 2s ease-in-out infinite}
.ov2434-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2434-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2434-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2434-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2434-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2434-s0{animation-name:ov2434-k0}
@keyframes ov2434-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2434-s1{animation-name:ov2434-k1}
@keyframes ov2434-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2434-s2{animation-name:ov2434-k2}
@media (prefers-reduced-motion: reduce){.ov2434-s{animation:none!important;opacity:0}.ov2434-s2{animation:none!important;opacity:1}.ov2434-m,.ov2434-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2434" role="img" aria-label="Using a Robot to Print the Lexicographically Smallest String: hold characters on a stack and print the top whenever it is no larger than every character still unread">
      <style>{css}</style>
      <div className="ov2434-title">Using a Robot to Print the Lexicographically Smallest String</div>
      <div className="ov2434-stage">
        <div className="ov2434-s ov2434-s0">
          <svg viewBox="0 0 340 170" className="ov2434-svg" role="presentation"><rect x="120" y="50" width="50" height="40" rx="6" className="ov2434-b"/><text x="145.0" y="75.0" className="ov2434-t">b</text><rect x="176" y="50" width="50" height="40" rx="6" className="ov2434-b"/><text x="201.0" y="75.0" className="ov2434-t">c</text><rect x="232" y="50" width="50" height="40" rx="6" className="ov2434-b"/><text x="257.0" y="75.0" className="ov2434-t">a</text></svg>
          <div className="ov2434-cap">String bca: the robot reads one character at a time</div>
        </div>
        <div className="ov2434-s ov2434-s1">
          <svg viewBox="0 0 340 170" className="ov2434-svg" role="presentation"><rect x="120" y="50" width="50" height="40" rx="6" className="ov2434-h"/><text x="145.0" y="75.0" className="ov2434-t">b</text><rect x="176" y="50" width="50" height="40" rx="6" className="ov2434-h"/><text x="201.0" y="75.0" className="ov2434-t">c</text><text x="170" y="140" className="ov2434-d">a waits unread</text></svg>
          <div className="ov2434-cap">Read b, then c: the stack holds b and c, and a is still unread</div>
        </div>
        <div className="ov2434-s ov2434-s2">
          <svg viewBox="0 0 340 170" className="ov2434-svg" role="presentation"><rect x="120" y="100" width="50" height="40" rx="6" className="ov2434-a"/><text x="145.0" y="125.0" className="ov2434-t">a</text><rect x="176" y="100" width="50" height="40" rx="6" className="ov2434-a"/><text x="201.0" y="125.0" className="ov2434-t">b</text><rect x="232" y="100" width="50" height="40" rx="6" className="ov2434-a"/><text x="257.0" y="125.0" className="ov2434-t">c</text><text x="170" y="160" className="ov2434-t">answer abc</text></svg>
          <div className="ov2434-cap">Read a: print a, then print c and b; answer abc</div>
        </div>
      </div>
      <div className="ov2434-goal">Goal: hold characters on a stack and print the top whenever it is no larger than every character still unread</div>
    </div>
  )
}
