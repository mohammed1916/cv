const css = `
.ov2452{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2452-title{font-size:0.9rem;color:var(--text-dim)}
.ov2452-stage{display:grid}
.ov2452-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2452-svg{width:100%;height:auto;max-height:190px}
.ov2452-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2452-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2452-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2452-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2452-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2452-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2452-f{fill:var(--primary)}
.ov2452-p{transform-box:fill-box;transform-origin:center;animation:ov2452-pulse 1.6s ease-in-out infinite}
.ov2452-m{animation:ov2452-mv 2s ease-in-out infinite}
.ov2452-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2452-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2452-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2452-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2452-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2452-s0{animation-name:ov2452-k0}
@keyframes ov2452-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2452-s1{animation-name:ov2452-k1}
@keyframes ov2452-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2452-s2{animation-name:ov2452-k2}
@media (prefers-reduced-motion: reduce){.ov2452-s{animation:none!important;opacity:0}.ov2452-s2{animation:none!important;opacity:1}.ov2452-m,.ov2452-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2452" role="img" aria-label="Words Within Two Edits of Dictionary: keep each query that matches some dictionary word with at most two differing letters, stopping early when the mismatches reach three">
      <style>{css}</style>
      <div className="ov2452-title">Words Within Two Edits of Dictionary</div>
      <div className="ov2452-stage">
        <div className="ov2452-s ov2452-s0">
          <svg viewBox="0 0 340 170" className="ov2452-svg" role="presentation"><rect x="100" y="50" width="50" height="40" rx="6" className="ov2452-b"/><text x="125.0" y="75.0" className="ov2452-t">a</text><rect x="156" y="50" width="50" height="40" rx="6" className="ov2452-b"/><text x="181.0" y="75.0" className="ov2452-t">b</text><rect x="212" y="50" width="50" height="40" rx="6" className="ov2452-b"/><text x="237.0" y="75.0" className="ov2452-t">c</text><rect x="100" y="100" width="50" height="40" rx="6" className="ov2452-b"/><text x="125.0" y="125.0" className="ov2452-t">a</text><rect x="156" y="100" width="50" height="40" rx="6" className="ov2452-b"/><text x="181.0" y="125.0" className="ov2452-t">b</text><rect x="212" y="100" width="50" height="40" rx="6" className="ov2452-b"/><text x="237.0" y="125.0" className="ov2452-t">d</text></svg>
          <div className="ov2452-cap">Query word abc and dictionary word abd: compare letter by letter</div>
        </div>
        <div className="ov2452-s ov2452-s1">
          <svg viewBox="0 0 340 170" className="ov2452-svg" role="presentation"><rect x="100" y="50" width="50" height="40" rx="6" className="ov2452-b"/><text x="125.0" y="75.0" className="ov2452-t">a</text><rect x="156" y="50" width="50" height="40" rx="6" className="ov2452-b"/><text x="181.0" y="75.0" className="ov2452-t">b</text><rect x="212" y="50" width="50" height="40" rx="6" className="ov2452-h"/><text x="237.0" y="75.0" className="ov2452-t">c</text><rect x="100" y="100" width="50" height="40" rx="6" className="ov2452-b"/><text x="125.0" y="125.0" className="ov2452-t">a</text><rect x="156" y="100" width="50" height="40" rx="6" className="ov2452-b"/><text x="181.0" y="125.0" className="ov2452-t">b</text><rect x="212" y="100" width="50" height="40" rx="6" className="ov2452-h"/><text x="237.0" y="125.0" className="ov2452-t">d</text></svg>
          <div className="ov2452-cap">One mismatch at position 2: within two edits, so keep the query</div>
        </div>
        <div className="ov2452-s ov2452-s2">
          <svg viewBox="0 0 340 170" className="ov2452-svg" role="presentation"><text x="170" y="140" className="ov2452-t">answer: abc is kept</text></svg>
          <div className="ov2452-cap">Every query with a close dictionary word is kept</div>
        </div>
      </div>
      <div className="ov2452-goal">Goal: keep each query that matches some dictionary word with at most two differing letters, stopping early when the mismatches reach three</div>
    </div>
  )
}
