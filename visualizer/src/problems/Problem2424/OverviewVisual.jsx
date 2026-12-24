const css = `
.ov2424{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2424-title{font-size:0.9rem;color:var(--text-dim)}
.ov2424-stage{display:grid}
.ov2424-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2424-svg{width:100%;height:auto;max-height:190px}
.ov2424-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2424-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2424-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2424-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2424-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2424-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2424-f{fill:var(--primary)}
.ov2424-p{transform-box:fill-box;transform-origin:center;animation:ov2424-pulse 1.6s ease-in-out infinite}
.ov2424-m{animation:ov2424-mv 2s ease-in-out infinite}
.ov2424-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2424-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2424-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2424-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2424-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2424-s0{animation-name:ov2424-k0}
@keyframes ov2424-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2424-s1{animation-name:ov2424-k1}
@keyframes ov2424-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2424-s2{animation-name:ov2424-k2}
@media (prefers-reduced-motion: reduce){.ov2424-s{animation:none!important;opacity:0}.ov2424-s2{animation:none!important;opacity:1}.ov2424-m,.ov2424-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2424" role="img" aria-label="Longest Uploaded Prefix: videos are numbered 1 to n and arrive in any order; report how far the uploaded run reaches from 1">
      <style>{css}</style>
      <div className="ov2424-title">Longest Uploaded Prefix</div>
      <div className="ov2424-stage">
        <div className="ov2424-s ov2424-s0">
          <svg viewBox="0 0 340 170" className="ov2424-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2424-b"/><text x="85.0" y="75.0" className="ov2424-t">1</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2424-b"/><text x="141.0" y="75.0" className="ov2424-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2424-h"/><text x="197.0" y="75.0" className="ov2424-t">3</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2424-b"/><text x="253.0" y="75.0" className="ov2424-t">4</text><text x="170" y="130" className="ov2424-d">prefix length 0</text></svg>
          <div className="ov2424-cap">Upload video 3 first: 1 and 2 are still missing</div>
        </div>
        <div className="ov2424-s ov2424-s1">
          <svg viewBox="0 0 340 170" className="ov2424-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2424-h"/><text x="85.0" y="75.0" className="ov2424-t">1</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2424-b"/><text x="141.0" y="75.0" className="ov2424-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2424-h"/><text x="197.0" y="75.0" className="ov2424-t">3</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2424-b"/><text x="253.0" y="75.0" className="ov2424-t">4</text><text x="170" y="130" className="ov2424-d">prefix length 1</text></svg>
          <div className="ov2424-cap">Upload 1: prefix extends to 1</div>
        </div>
        <div className="ov2424-s ov2424-s2">
          <svg viewBox="0 0 340 170" className="ov2424-svg" role="presentation"><rect x="60" y="50" width="50" height="40" rx="6" className="ov2424-h"/><text x="85.0" y="75.0" className="ov2424-t">1</text><rect x="116" y="50" width="50" height="40" rx="6" className="ov2424-h"/><text x="141.0" y="75.0" className="ov2424-t">2</text><rect x="172" y="50" width="50" height="40" rx="6" className="ov2424-h"/><text x="197.0" y="75.0" className="ov2424-t">3</text><rect x="228" y="50" width="50" height="40" rx="6" className="ov2424-b"/><text x="253.0" y="75.0" className="ov2424-t">4</text><text x="170" y="160" className="ov2424-t">prefix length 3</text></svg>
          <div className="ov2424-cap">Upload 2: the run 1 2 3 is complete, so prefix length 3</div>
        </div>
      </div>
      <div className="ov2424-goal">Goal: videos are numbered 1 to n and arrive in any order; report how far the uploaded run reaches from 1</div>
    </div>
  )
}
