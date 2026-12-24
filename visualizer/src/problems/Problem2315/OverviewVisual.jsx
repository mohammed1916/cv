const css = `
.ov2315{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2315-title{font-size:0.9rem;color:var(--text-dim)}
.ov2315-stage{display:grid}
.ov2315-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2315-svg{width:100%;height:auto;max-height:190px}
.ov2315-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2315-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2315-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2315-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2315-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2315-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2315-f{fill:var(--primary)}
.ov2315-p{transform-box:fill-box;transform-origin:center;animation:ov2315-pulse 1.6s ease-in-out infinite}
.ov2315-m{animation:ov2315-mv 2s ease-in-out infinite}
.ov2315-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2315-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2315-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2315-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2315-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2315-s0{animation-name:ov2315-k0}
@keyframes ov2315-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2315-s1{animation-name:ov2315-k1}
@keyframes ov2315-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2315-s2{animation-name:ov2315-k2}
@media (prefers-reduced-motion: reduce){.ov2315-s{animation:none!important;opacity:0}.ov2315-s2{animation:none!important;opacity:1}.ov2315-m,.ov2315-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2315" role="img" aria-label="Count Asterisks: count asterisks, but skip every asterisk that sits between a pair of vertical bars">
      <style>{css}</style>
      <div className="ov2315-title">Count Asterisks</div>
      <div className="ov2315-stage">
        <div className="ov2315-s ov2315-s0">
          <svg viewBox="0 0 340 170" className="ov2315-svg" role="presentation"><rect x="10" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="21.0" y="75.0" className="ov2315-t">a</text><rect x="38" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="49.0" y="75.0" className="ov2315-t">|</text><rect x="66" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="77.0" y="75.0" className="ov2315-t">*</text><rect x="94" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="105.0" y="75.0" className="ov2315-t">b</text><rect x="122" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="133.0" y="75.0" className="ov2315-t">|</text><rect x="150" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="161.0" y="75.0" className="ov2315-t">c</text><rect x="178" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="189.0" y="75.0" className="ov2315-t">*</text><rect x="206" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="217.0" y="75.0" className="ov2315-t">d</text><rect x="234" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="245.0" y="75.0" className="ov2315-t">|</text><rect x="262" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="273.0" y="75.0" className="ov2315-t">e</text><rect x="290" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="301.0" y="75.0" className="ov2315-t">*</text></svg>
          <div className="ov2315-cap">String a|*b|c*d|e*: every asterisk is a candidate</div>
        </div>
        <div className="ov2315-s ov2315-s1">
          <svg viewBox="0 0 340 170" className="ov2315-svg" role="presentation"><rect x="10" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="21.0" y="75.0" className="ov2315-t">a</text><rect x="38" y="50" width="22" height="40" rx="6" className="ov2315-h"/><text x="49.0" y="75.0" className="ov2315-t">|</text><rect x="66" y="50" width="22" height="40" rx="6" className="ov2315-h"/><text x="77.0" y="75.0" className="ov2315-t">*</text><rect x="94" y="50" width="22" height="40" rx="6" className="ov2315-h"/><text x="105.0" y="75.0" className="ov2315-t">b</text><rect x="122" y="50" width="22" height="40" rx="6" className="ov2315-h"/><text x="133.0" y="75.0" className="ov2315-t">|</text><rect x="150" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="161.0" y="75.0" className="ov2315-t">c</text><rect x="178" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="189.0" y="75.0" className="ov2315-t">*</text><rect x="206" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="217.0" y="75.0" className="ov2315-t">d</text><rect x="234" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="245.0" y="75.0" className="ov2315-t">|</text><rect x="262" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="273.0" y="75.0" className="ov2315-t">e</text><rect x="290" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="301.0" y="75.0" className="ov2315-t">*</text><text x="170" y="120" className="ov2315-d">inside the first pair: skip</text></svg>
          <div className="ov2315-cap">Bars come in pairs: the asterisk between the first pair is skipped</div>
        </div>
        <div className="ov2315-s ov2315-s2">
          <svg viewBox="0 0 340 170" className="ov2315-svg" role="presentation"><rect x="10" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="21.0" y="75.0" className="ov2315-t">a</text><rect x="38" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="49.0" y="75.0" className="ov2315-t">|</text><rect x="66" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="77.0" y="75.0" className="ov2315-t">*</text><rect x="94" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="105.0" y="75.0" className="ov2315-t">b</text><rect x="122" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="133.0" y="75.0" className="ov2315-t">|</text><rect x="150" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="161.0" y="75.0" className="ov2315-t">c</text><rect x="178" y="50" width="22" height="40" rx="6" className="ov2315-h"/><text x="189.0" y="75.0" className="ov2315-t">*</text><rect x="206" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="217.0" y="75.0" className="ov2315-t">d</text><rect x="234" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="245.0" y="75.0" className="ov2315-t">|</text><rect x="262" y="50" width="22" height="40" rx="6" className="ov2315-b"/><text x="273.0" y="75.0" className="ov2315-t">e</text><rect x="290" y="50" width="22" height="40" rx="6" className="ov2315-h"/><text x="301.0" y="75.0" className="ov2315-t">*</text><text x="170" y="150" className="ov2315-t">count = 2</text></svg>
          <div className="ov2315-cap">Asterisks outside every pair are counted: the one after c and the last one, 2 in total</div>
        </div>
      </div>
      <div className="ov2315-goal">Goal: count asterisks, but skip every asterisk that sits between a pair of vertical bars</div>
    </div>
  )
}
