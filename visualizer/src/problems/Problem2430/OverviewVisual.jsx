const css = `
.ov2430{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2430-title{font-size:0.9rem;color:var(--text-dim)}
.ov2430-stage{display:grid}
.ov2430-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2430-svg{width:100%;height:auto;max-height:190px}
.ov2430-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2430-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2430-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2430-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2430-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2430-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2430-f{fill:var(--primary)}
.ov2430-p{transform-box:fill-box;transform-origin:center;animation:ov2430-pulse 1.6s ease-in-out infinite}
.ov2430-m{animation:ov2430-mv 2s ease-in-out infinite}
.ov2430-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2430-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2430-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2430-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2430-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2430-s0{animation-name:ov2430-k0}
@keyframes ov2430-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2430-s1{animation-name:ov2430-k1}
@keyframes ov2430-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2430-s2{animation-name:ov2430-k2}
@media (prefers-reduced-motion: reduce){.ov2430-s{animation:none!important;opacity:0}.ov2430-s2{animation:none!important;opacity:1}.ov2430-m,.ov2430-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2430" role="img" aria-label="Maximum Deletions on a String: from each position delete the whole rest or a repeated prefix; a suffix DP keeps the best count for every start">
      <style>{css}</style>
      <div className="ov2430-title">Maximum Deletions on a String</div>
      <div className="ov2430-stage">
        <div className="ov2430-s ov2430-s0">
          <svg viewBox="0 0 340 170" className="ov2430-svg" role="presentation"><rect x="60" y="50" width="38" height="40" rx="6" className="ov2430-b"/><text x="79.0" y="75.0" className="ov2430-t">a</text><rect x="104" y="50" width="38" height="40" rx="6" className="ov2430-b"/><text x="123.0" y="75.0" className="ov2430-t">a</text><rect x="148" y="50" width="38" height="40" rx="6" className="ov2430-b"/><text x="167.0" y="75.0" className="ov2430-t">a</text><rect x="192" y="50" width="38" height="40" rx="6" className="ov2430-b"/><text x="211.0" y="75.0" className="ov2430-t">a</text><rect x="236" y="50" width="38" height="40" rx="6" className="ov2430-b"/><text x="255.0" y="75.0" className="ov2430-t">a</text></svg>
          <div className="ov2430-cap">String aaaaa: from the start, delete one a at a time or a repeated prefix</div>
        </div>
        <div className="ov2430-s ov2430-s1">
          <svg viewBox="0 0 340 170" className="ov2430-svg" role="presentation"><rect x="60" y="50" width="38" height="40" rx="6" className="ov2430-h"/><text x="79.0" y="75.0" className="ov2430-t">a</text><rect x="104" y="50" width="38" height="40" rx="6" className="ov2430-h"/><text x="123.0" y="75.0" className="ov2430-t">a</text><rect x="148" y="50" width="38" height="40" rx="6" className="ov2430-b"/><text x="167.0" y="75.0" className="ov2430-t">a</text><rect x="192" y="50" width="38" height="40" rx="6" className="ov2430-b"/><text x="211.0" y="75.0" className="ov2430-t">a</text><rect x="236" y="50" width="38" height="40" rx="6" className="ov2430-b"/><text x="255.0" y="75.0" className="ov2430-t">a</text><text x="170" y="140" className="ov2430-d">suffix DP</text></svg>
          <div className="ov2430-cap">Delete the prefix a (1 step), then aa (2 steps) so the rest repeats</div>
        </div>
        <div className="ov2430-s ov2430-s2">
          <svg viewBox="0 0 340 170" className="ov2430-svg" role="presentation"><rect x="60" y="50" width="38" height="40" rx="6" className="ov2430-a"/><text x="79.0" y="75.0" className="ov2430-t">a</text><rect x="104" y="50" width="38" height="40" rx="6" className="ov2430-a"/><text x="123.0" y="75.0" className="ov2430-t">a</text><rect x="148" y="50" width="38" height="40" rx="6" className="ov2430-a"/><text x="167.0" y="75.0" className="ov2430-t">a</text><rect x="192" y="50" width="38" height="40" rx="6" className="ov2430-a"/><text x="211.0" y="75.0" className="ov2430-t">a</text><rect x="236" y="50" width="38" height="40" rx="6" className="ov2430-a"/><text x="255.0" y="75.0" className="ov2430-t">a</text><text x="170" y="160" className="ov2430-t">answer 5</text></svg>
          <div className="ov2430-cap">Best count from the start: 5 deletions</div>
        </div>
      </div>
      <div className="ov2430-goal">Goal: from each position delete the whole rest or a repeated prefix; a suffix DP keeps the best count for every start</div>
    </div>
  )
}
