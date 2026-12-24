const css = `
.ov2405{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2405-title{font-size:0.9rem;color:var(--text-dim)}
.ov2405-stage{display:grid}
.ov2405-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2405-svg{width:100%;height:auto;max-height:190px}
.ov2405-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2405-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2405-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2405-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2405-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2405-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2405-f{fill:var(--primary)}
.ov2405-p{transform-box:fill-box;transform-origin:center;animation:ov2405-pulse 1.6s ease-in-out infinite}
.ov2405-m{animation:ov2405-mv 2s ease-in-out infinite}
.ov2405-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2405-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2405-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2405-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2405-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2405-s0{animation-name:ov2405-k0}
@keyframes ov2405-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2405-s1{animation-name:ov2405-k1}
@keyframes ov2405-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2405-s2{animation-name:ov2405-k2}
@media (prefers-reduced-motion: reduce){.ov2405-s{animation:none!important;opacity:0}.ov2405-s2{animation:none!important;opacity:1}.ov2405-m,.ov2405-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2405" role="img" aria-label="Optimal Partition of String: extend the current piece until a letter repeats, then start a new piece; this cut is the fewest possible">
      <style>{css}</style>
      <div className="ov2405-title">Optimal Partition of String</div>
      <div className="ov2405-stage">
        <div className="ov2405-s ov2405-s0">
          <svg viewBox="0 0 340 170" className="ov2405-svg" role="presentation"><rect x="30" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="47.0" y="75.0" className="ov2405-t">a</text><rect x="70" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="87.0" y="75.0" className="ov2405-t">b</text><rect x="110" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="127.0" y="75.0" className="ov2405-t">a</text><rect x="150" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="167.0" y="75.0" className="ov2405-t">c</text><rect x="190" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="207.0" y="75.0" className="ov2405-t">a</text><rect x="230" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="247.0" y="75.0" className="ov2405-t">b</text><rect x="270" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="287.0" y="75.0" className="ov2405-t">a</text></svg>
          <div className="ov2405-cap">String abacaba: start a piece</div>
        </div>
        <div className="ov2405-s ov2405-s1">
          <svg viewBox="0 0 340 170" className="ov2405-svg" role="presentation"><rect x="30" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="47.0" y="75.0" className="ov2405-t">a</text><rect x="70" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="87.0" y="75.0" className="ov2405-t">b</text><rect x="110" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="127.0" y="75.0" className="ov2405-t">a</text><rect x="150" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="167.0" y="75.0" className="ov2405-t">c</text><rect x="190" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="207.0" y="75.0" className="ov2405-t">a</text><rect x="230" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="247.0" y="75.0" className="ov2405-t">b</text><rect x="270" y="50" width="34" height="40" rx="6" className="ov2405-b"/><text x="287.0" y="75.0" className="ov2405-t">a</text><text x="170" y="140" className="ov2405-d">piece 1 = ab</text></svg>
          <div className="ov2405-cap">Piece 1 is ab; the next a repeats, so the piece ends</div>
        </div>
        <div className="ov2405-s ov2405-s2">
          <svg viewBox="0 0 340 170" className="ov2405-svg" role="presentation"><rect x="30" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="47.0" y="75.0" className="ov2405-t">a</text><rect x="70" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="87.0" y="75.0" className="ov2405-t">b</text><rect x="110" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="127.0" y="75.0" className="ov2405-t">a</text><rect x="150" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="167.0" y="75.0" className="ov2405-t">c</text><rect x="190" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="207.0" y="75.0" className="ov2405-t">a</text><rect x="230" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="247.0" y="75.0" className="ov2405-t">b</text><rect x="270" y="50" width="34" height="40" rx="6" className="ov2405-h"/><text x="287.0" y="75.0" className="ov2405-t">a</text><text x="170" y="160" className="ov2405-t">answer 4</text></svg>
          <div className="ov2405-cap">Pieces: ab, ac, ab, a; the minimum number of pieces is 4</div>
        </div>
      </div>
      <div className="ov2405-goal">Goal: extend the current piece until a letter repeats, then start a new piece; this cut is the fewest possible</div>
    </div>
  )
}
