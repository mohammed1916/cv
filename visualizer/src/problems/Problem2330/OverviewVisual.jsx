const css = `
.ov2330{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2330-title{font-size:0.9rem;color:var(--text-dim)}
.ov2330-stage{display:grid}
.ov2330-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2330-svg{width:100%;height:auto;max-height:190px}
.ov2330-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2330-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2330-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2330-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2330-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2330-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2330-f{fill:var(--primary)}
.ov2330-p{transform-box:fill-box;transform-origin:center;animation:ov2330-pulse 1.6s ease-in-out infinite}
.ov2330-m{animation:ov2330-mv 2s ease-in-out infinite}
.ov2330-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2330-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2330-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2330-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2330-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2330-s0{animation-name:ov2330-k0}
@keyframes ov2330-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2330-s1{animation-name:ov2330-k1}
@keyframes ov2330-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2330-s2{animation-name:ov2330-k2}
@media (prefers-reduced-motion: reduce){.ov2330-s{animation:none!important;opacity:0}.ov2330-s2{animation:none!important;opacity:1}.ov2330-m,.ov2330-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2330" role="img" aria-label="Valid Palindrome IV: count mirror pairs that disagree; two changes can repair at most two of them">
      <style>{css}</style>
      <div className="ov2330-title">Valid Palindrome IV</div>
      <div className="ov2330-stage">
        <div className="ov2330-s ov2330-s0">
          <svg viewBox="0 0 340 170" className="ov2330-svg" role="presentation"><rect x="20" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="40.0" y="75.0" className="ov2330-t">a</text><rect x="66" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="86.0" y="75.0" className="ov2330-t">b</text><rect x="112" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="132.0" y="75.0" className="ov2330-t">c</text><rect x="158" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="178.0" y="75.0" className="ov2330-t">x</text><rect x="204" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="224.0" y="75.0" className="ov2330-t">b</text><rect x="250" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="270.0" y="75.0" className="ov2330-t">a</text></svg>
          <div className="ov2330-cap">String a b c x b a: pair the ends and walk inward</div>
        </div>
        <div className="ov2330-s ov2330-s1">
          <svg viewBox="0 0 340 170" className="ov2330-svg" role="presentation"><rect x="20" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="40.0" y="75.0" className="ov2330-t">a</text><rect x="66" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="86.0" y="75.0" className="ov2330-t">b</text><rect x="112" y="50" width="40" height="40" rx="6" className="ov2330-h"/><text x="132.0" y="75.0" className="ov2330-t">c</text><rect x="158" y="50" width="40" height="40" rx="6" className="ov2330-h"/><text x="178.0" y="75.0" className="ov2330-t">x</text><rect x="204" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="224.0" y="75.0" className="ov2330-t">b</text><rect x="250" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="270.0" y="75.0" className="ov2330-t">a</text></svg>
          <div className="ov2330-cap">Mirror pairs: (a,a) match, (b,b) match, (c,x) disagree</div>
        </div>
        <div className="ov2330-s ov2330-s2">
          <svg viewBox="0 0 340 170" className="ov2330-svg" role="presentation"><rect x="20" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="40.0" y="75.0" className="ov2330-t">a</text><rect x="66" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="86.0" y="75.0" className="ov2330-t">b</text><rect x="112" y="50" width="40" height="40" rx="6" className="ov2330-h"/><text x="132.0" y="75.0" className="ov2330-t">c</text><rect x="158" y="50" width="40" height="40" rx="6" className="ov2330-h"/><text x="178.0" y="75.0" className="ov2330-t">x</text><rect x="204" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="224.0" y="75.0" className="ov2330-t">b</text><rect x="250" y="50" width="40" height="40" rx="6" className="ov2330-b"/><text x="270.0" y="75.0" className="ov2330-t">a</text><text x="170" y="130" className="ov2330-t">1 change needed</text></svg>
          <div className="ov2330-cap">One disagreeing pair needs one change; the answer is 1</div>
        </div>
      </div>
      <div className="ov2330-goal">Goal: count mirror pairs that disagree; two changes can repair at most two of them</div>
    </div>
  )
}
