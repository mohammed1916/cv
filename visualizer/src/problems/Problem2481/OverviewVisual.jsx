const css = `
.ov2481{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2481-title{font-size:0.9rem;color:var(--text-dim)}
.ov2481-stage{display:grid}
.ov2481-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2481-svg{width:100%;height:auto;max-height:190px}
.ov2481-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2481-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2481-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2481-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2481-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2481-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2481-f{fill:var(--primary)}
.ov2481-p{transform-box:fill-box;transform-origin:center;animation:ov2481-pulse 1.6s ease-in-out infinite}
.ov2481-m{animation:ov2481-mv 2s ease-in-out infinite}
.ov2481-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2481-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2481-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2481-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2481-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2481-s0{animation-name:ov2481-k0}
@keyframes ov2481-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2481-s1{animation-name:ov2481-k1}
@keyframes ov2481-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2481-s2{animation-name:ov2481-k2}
@media (prefers-reduced-motion: reduce){.ov2481-s{animation:none!important;opacity:0}.ov2481-s2{animation:none!important;opacity:1}.ov2481-m,.ov2481-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2481" role="img" aria-label="Minimum Cuts to Divide a Circle: use one cut for a single piece, n halves for an even count, and n cuts for an odd count greater than one">
      <style>{css}</style>
      <div className="ov2481-title">Minimum Cuts to Divide a Circle</div>
      <div className="ov2481-stage">
        <div className="ov2481-s ov2481-s0">
          <svg viewBox="0 0 340 170" className="ov2481-svg" role="presentation"><circle cx="170" cy="90" r="50" className="ov2481-b"/><text x="170" y="94" className="ov2481-t">1</text></svg>
          <div className="ov2481-cap">Circle to be divided into n equal pieces; n = 1 needs no cut</div>
        </div>
        <div className="ov2481-s ov2481-s1">
          <svg viewBox="0 0 340 170" className="ov2481-svg" role="presentation"><circle cx="170" cy="90" r="50" className="ov2481-b"/><line x1="120" y1="90" x2="220" y2="90" className="ov2481-a"/><line x1="170" y1="40" x2="170" y2="140" className="ov2481-a"/><text x="170" y="160" className="ov2481-d">2 cuts for 4 pieces</text></svg>
          <div className="ov2481-cap">n = 4: even count cut as halves, each cut passes through the centre</div>
        </div>
        <div className="ov2481-s ov2481-s2">
          <svg viewBox="0 0 340 170" className="ov2481-svg" role="presentation"><circle cx="170" cy="90" r="50" className="ov2481-b"/><line x1="170" y1="90" x2="170" y2="40" className="ov2481-a"/><line x1="170" y1="90" x2="218" y2="105" className="ov2481-a"/><text x="170" y="160" className="ov2481-t">answer 5 cuts</text></svg>
          <div className="ov2481-cap">n = 5: odd count needs one cut per piece edge; answer 5</div>
        </div>
      </div>
      <div className="ov2481-goal">Goal: use one cut for a single piece, n halves for an even count, and n cuts for an odd count greater than one</div>
    </div>
  )
}
