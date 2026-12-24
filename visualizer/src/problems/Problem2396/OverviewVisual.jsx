const css = `
.ov2396{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2396-title{font-size:0.9rem;color:var(--text-dim)}
.ov2396-stage{display:grid}
.ov2396-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2396-svg{width:100%;height:auto;max-height:190px}
.ov2396-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2396-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2396-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2396-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2396-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2396-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2396-f{fill:var(--primary)}
.ov2396-p{transform-box:fill-box;transform-origin:center;animation:ov2396-pulse 1.6s ease-in-out infinite}
.ov2396-m{animation:ov2396-mv 2s ease-in-out infinite}
.ov2396-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2396-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2396-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2396-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2396-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2396-s0{animation-name:ov2396-k0}
@keyframes ov2396-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2396-s1{animation-name:ov2396-k1}
@keyframes ov2396-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2396-s2{animation-name:ov2396-k2}
@media (prefers-reduced-motion: reduce){.ov2396-s{animation:none!important;opacity:0}.ov2396-s2{animation:none!important;opacity:1}.ov2396-m,.ov2396-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2396" role="img" aria-label="Strictly Palindromic Number: write n in every base from 2 to n minus 2 and check for palindromes; one non-palindrome in any base settles the answer">
      <style>{css}</style>
      <div className="ov2396-title">Strictly Palindromic Number</div>
      <div className="ov2396-stage">
        <div className="ov2396-s ov2396-s0">
          <svg viewBox="0 0 340 170" className="ov2396-svg" role="presentation"><rect x="120" y="50" width="34" height="40" rx="6" className="ov2396-b"/><text x="137.0" y="75.0" className="ov2396-t">1</text><rect x="160" y="50" width="34" height="40" rx="6" className="ov2396-b"/><text x="177.0" y="75.0" className="ov2396-t">0</text><rect x="200" y="50" width="34" height="40" rx="6" className="ov2396-b"/><text x="217.0" y="75.0" className="ov2396-t">0</text><rect x="240" y="50" width="34" height="40" rx="6" className="ov2396-b"/><text x="257.0" y="75.0" className="ov2396-t">1</text><text x="170" y="120" className="ov2396-d">base 2</text></svg>
          <div className="ov2396-cap">Take n = 9 and write it in base 2: 1001, a palindrome</div>
        </div>
        <div className="ov2396-s ov2396-s1">
          <svg viewBox="0 0 340 170" className="ov2396-svg" role="presentation"><rect x="120" y="50" width="34" height="40" rx="6" className="ov2396-h"/><text x="137.0" y="75.0" className="ov2396-t">1</text><rect x="160" y="50" width="34" height="40" rx="6" className="ov2396-b"/><text x="177.0" y="75.0" className="ov2396-t">0</text><rect x="200" y="50" width="34" height="40" rx="6" className="ov2396-h"/><text x="217.0" y="75.0" className="ov2396-t">0</text><text x="170" y="120" className="ov2396-d">base 3 fails</text></svg>
          <div className="ov2396-cap">Base 3: 100, not a palindrome, so n fails</div>
        </div>
        <div className="ov2396-s ov2396-s2">
          <svg viewBox="0 0 340 170" className="ov2396-svg" role="presentation"><text x="170" y="100" className="ov2396-t">answer false</text></svg>
          <div className="ov2396-cap">One base that fails settles the question: answer false</div>
        </div>
      </div>
      <div className="ov2396-goal">Goal: write n in every base from 2 to n minus 2 and check for palindromes; one non-palindrome in any base settles the answer</div>
    </div>
  )
}
