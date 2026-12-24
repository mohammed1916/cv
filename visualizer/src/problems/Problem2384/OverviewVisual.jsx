const css = `
.ov2384{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2384-title{font-size:0.9rem;color:var(--text-dim)}
.ov2384-stage{display:grid}
.ov2384-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2384-svg{width:100%;height:auto;max-height:190px}
.ov2384-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2384-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2384-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2384-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2384-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2384-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2384-f{fill:var(--primary)}
.ov2384-p{transform-box:fill-box;transform-origin:center;animation:ov2384-pulse 1.6s ease-in-out infinite}
.ov2384-m{animation:ov2384-mv 2s ease-in-out infinite}
.ov2384-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2384-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2384-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2384-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2384-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2384-s0{animation-name:ov2384-k0}
@keyframes ov2384-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2384-s1{animation-name:ov2384-k1}
@keyframes ov2384-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2384-s2{animation-name:ov2384-k2}
@media (prefers-reduced-motion: reduce){.ov2384-s{animation:none!important;opacity:0}.ov2384-s2{animation:none!important;opacity:1}.ov2384-m,.ov2384-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2384" role="img" aria-label="Largest Palindromic Number: pair up the digits from 9 down to 0 for the outside of the palindrome, then place the largest odd leftover in the middle">
      <style>{css}</style>
      <div className="ov2384-title">Largest Palindromic Number</div>
      <div className="ov2384-stage">
        <div className="ov2384-s ov2384-s0">
          <svg viewBox="0 0 340 170" className="ov2384-svg" role="presentation"><rect x="20" y="50" width="34" height="40" rx="6" className="ov2384-b"/><text x="37.0" y="75.0" className="ov2384-t">9</text><rect x="60" y="50" width="34" height="40" rx="6" className="ov2384-b"/><text x="77.0" y="75.0" className="ov2384-t">9</text><rect x="100" y="50" width="34" height="40" rx="6" className="ov2384-b"/><text x="117.0" y="75.0" className="ov2384-t">2</text><rect x="140" y="50" width="34" height="40" rx="6" className="ov2384-b"/><text x="157.0" y="75.0" className="ov2384-t">2</text><rect x="180" y="50" width="34" height="40" rx="6" className="ov2384-b"/><text x="197.0" y="75.0" className="ov2384-t">1</text><rect x="220" y="50" width="34" height="40" rx="6" className="ov2384-b"/><text x="237.0" y="75.0" className="ov2384-t">1</text><rect x="260" y="50" width="34" height="40" rx="6" className="ov2384-b"/><text x="277.0" y="75.0" className="ov2384-t">0</text><rect x="300" y="50" width="34" height="40" rx="6" className="ov2384-b"/><text x="317.0" y="75.0" className="ov2384-t">0</text></svg>
          <div className="ov2384-cap">Digits 1 1 2 2 9 9 0 0: count each digit</div>
        </div>
        <div className="ov2384-s ov2384-s1">
          <svg viewBox="0 0 340 170" className="ov2384-svg" role="presentation"><rect x="60" y="50" width="54" height="40" rx="6" className="ov2384-h"/><text x="87.0" y="75.0" className="ov2384-t">9</text><rect x="120" y="50" width="54" height="40" rx="6" className="ov2384-h"/><text x="147.0" y="75.0" className="ov2384-t">2</text><rect x="180" y="50" width="54" height="40" rx="6" className="ov2384-h"/><text x="207.0" y="75.0" className="ov2384-t">1</text><rect x="60" y="100" width="54" height="40" rx="6" className="ov2384-h"/><text x="87.0" y="125.0" className="ov2384-t">9</text><rect x="120" y="100" width="54" height="40" rx="6" className="ov2384-h"/><text x="147.0" y="125.0" className="ov2384-t">2</text><rect x="180" y="100" width="54" height="40" rx="6" className="ov2384-h"/><text x="207.0" y="125.0" className="ov2384-t">1</text></svg>
          <div className="ov2384-cap">Pairs from the largest digit down form the outer layers: 9 9, 2 2, 1 1</div>
        </div>
        <div className="ov2384-s ov2384-s2">
          <svg viewBox="0 0 340 170" className="ov2384-svg" role="presentation"><text x="170" y="150" className="ov2384-t">palindrome 9 2 1 0 1 2 9</text></svg>
          <div className="ov2384-cap">Middle is the largest odd leftover; answer 9 2 1 0 1 2 9</div>
        </div>
      </div>
      <div className="ov2384-goal">Goal: pair up the digits from 9 down to 0 for the outside of the palindrome, then place the largest odd leftover in the middle</div>
    </div>
  )
}
