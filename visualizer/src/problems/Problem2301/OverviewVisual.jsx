const css = `
.ov2301{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2301-title{font-size:0.9rem;color:var(--text-dim)}
.ov2301-stage{display:grid}
.ov2301-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2301-svg{width:100%;height:auto;max-height:190px}
.ov2301-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2301-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2301-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2301-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2301-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2301-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2301-f{fill:var(--primary)}
.ov2301-p{transform-box:fill-box;transform-origin:center;animation:ov2301-pulse 1.6s ease-in-out infinite}
.ov2301-m{animation:ov2301-mv 2s ease-in-out infinite}
.ov2301-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2301-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2301-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2301-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2301-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2301-s0{animation-name:ov2301-k0}
@keyframes ov2301-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2301-s1{animation-name:ov2301-k1}
@keyframes ov2301-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2301-s2{animation-name:ov2301-k2}
@media (prefers-reduced-motion: reduce){.ov2301-s{animation:none!important;opacity:0}.ov2301-s2{animation:none!important;opacity:1}.ov2301-m,.ov2301-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2301" role="img" aria-label="Match Substring After Replacement: slide the pattern across the text and accept a letter when it matches directly or through a listed replacement">
      <style>{css}</style>
      <div className="ov2301-title">Match Substring After Replacement</div>
      <div className="ov2301-stage">
        <div className="ov2301-s ov2301-s0">
          <svg viewBox="0 0 340 170" className="ov2301-svg" role="presentation"><rect x="10" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="25.0" y="75.0" className="ov2301-t">l</text><rect x="46" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="61.0" y="75.0" className="ov2301-t">e</text><rect x="82" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="97.0" y="75.0" className="ov2301-t">e</text><rect x="118" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="133.0" y="75.0" className="ov2301-t">t</text><rect x="154" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="169.0" y="75.0" className="ov2301-t">c</text><rect x="190" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="205.0" y="75.0" className="ov2301-t">o</text><rect x="226" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="241.0" y="75.0" className="ov2301-t">d</text><rect x="262" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="277.0" y="75.0" className="ov2301-t">e</text><rect x="10" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="25.0" y="125.0" className="ov2301-t">l</text><rect x="46" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="61.0" y="125.0" className="ov2301-t">e</text><rect x="82" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="97.0" y="125.0" className="ov2301-t">e</text></svg>
          <div className="ov2301-cap">Text s and pattern sub, with a replacement list such as (b to e)</div>
        </div>
        <div className="ov2301-s ov2301-s1">
          <svg viewBox="0 0 340 170" className="ov2301-svg" role="presentation"><rect x="10" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="25.0" y="75.0" className="ov2301-t">l</text><rect x="46" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="61.0" y="75.0" className="ov2301-t">e</text><rect x="82" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="97.0" y="75.0" className="ov2301-t">e</text><rect x="118" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="133.0" y="75.0" className="ov2301-t">t</text><rect x="154" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="169.0" y="75.0" className="ov2301-t">c</text><rect x="190" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="205.0" y="75.0" className="ov2301-t">o</text><rect x="226" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="241.0" y="75.0" className="ov2301-t">d</text><rect x="262" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="277.0" y="75.0" className="ov2301-t">e</text><rect x="10" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="25.0" y="125.0" className="ov2301-t">l</text><rect x="46" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="61.0" y="125.0" className="ov2301-t">e</text><rect x="82" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="97.0" y="125.0" className="ov2301-t">e</text></svg>
          <div className="ov2301-cap">Slide the pattern to position 0: l matches, e matches, e matches</div>
        </div>
        <div className="ov2301-s ov2301-s2">
          <svg viewBox="0 0 340 170" className="ov2301-svg" role="presentation"><rect x="10" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="25.0" y="75.0" className="ov2301-t">l</text><rect x="46" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="61.0" y="75.0" className="ov2301-t">e</text><rect x="82" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="97.0" y="75.0" className="ov2301-t">e</text><rect x="118" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="133.0" y="75.0" className="ov2301-t">t</text><rect x="154" y="50" width="30" height="40" rx="6" className="ov2301-h"/><text x="169.0" y="75.0" className="ov2301-t">c</text><rect x="190" y="50" width="30" height="40" rx="6" className="ov2301-h"/><text x="205.0" y="75.0" className="ov2301-t">o</text><rect x="226" y="50" width="30" height="40" rx="6" className="ov2301-h"/><text x="241.0" y="75.0" className="ov2301-t">d</text><rect x="262" y="50" width="30" height="40" rx="6" className="ov2301-b"/><text x="277.0" y="75.0" className="ov2301-t">e</text><rect x="154" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="169.0" y="125.0" className="ov2301-t">l</text><rect x="190" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="205.0" y="125.0" className="ov2301-t">e</text><rect x="226" y="100" width="30" height="40" rx="6" className="ov2301-h"/><text x="241.0" y="125.0" className="ov2301-t">e</text></svg>
          <div className="ov2301-cap">Slide to position 4: one letter differs but a replacement covers it</div>
        </div>
      </div>
      <div className="ov2301-goal">Goal: slide the pattern across the text and accept a letter when it matches directly or through a listed replacement</div>
    </div>
  )
}
