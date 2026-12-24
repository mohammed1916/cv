const css = `
.ov2472{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2472-title{font-size:0.9rem;color:var(--text-dim)}
.ov2472-stage{display:grid}
.ov2472-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2472-svg{width:100%;height:auto;max-height:190px}
.ov2472-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2472-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2472-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2472-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2472-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2472-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2472-f{fill:var(--primary)}
.ov2472-p{transform-box:fill-box;transform-origin:center;animation:ov2472-pulse 1.6s ease-in-out infinite}
.ov2472-m{animation:ov2472-mv 2s ease-in-out infinite}
.ov2472-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2472-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2472-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2472-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2472-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2472-s0{animation-name:ov2472-k0}
@keyframes ov2472-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2472-s1{animation-name:ov2472-k1}
@keyframes ov2472-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2472-s2{animation-name:ov2472-k2}
@media (prefers-reduced-motion: reduce){.ov2472-s{animation:none!important;opacity:0}.ov2472-s2{animation:none!important;opacity:1}.ov2472-m,.ov2472-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2472" role="img" aria-label="Maximum Number of Non-overlapping Palindrome Substrings: build a palindrome table, then extend a best-count array one end position at a time using palindromes of length at least k">
      <style>{css}</style>
      <div className="ov2472-title">Maximum Number of Non-overlapping Palindrome Substrings</div>
      <div className="ov2472-stage">
        <div className="ov2472-s ov2472-s0">
          <svg viewBox="0 0 340 170" className="ov2472-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="39.0" y="75.0" className="ov2472-t">a</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="83.0" y="75.0" className="ov2472-t">b</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="127.0" y="75.0" className="ov2472-t">a</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="171.0" y="75.0" className="ov2472-t">c</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="215.0" y="75.0" className="ov2472-t">c</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="259.0" y="75.0" className="ov2472-t">a</text><rect x="284" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="303.0" y="75.0" className="ov2472-t">b</text></svg>
          <div className="ov2472-cap">String abaccab with k = 2: palindromes of length at least 2 are candidates</div>
        </div>
        <div className="ov2472-s ov2472-s1">
          <svg viewBox="0 0 340 170" className="ov2472-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="39.0" y="75.0" className="ov2472-t">a</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="83.0" y="75.0" className="ov2472-t">b</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="127.0" y="75.0" className="ov2472-t">a</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2472-h"/><text x="171.0" y="75.0" className="ov2472-t">c</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2472-h"/><text x="215.0" y="75.0" className="ov2472-t">c</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="259.0" y="75.0" className="ov2472-t">a</text><rect x="284" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="303.0" y="75.0" className="ov2472-t">b</text><text x="170" y="140" className="ov2472-d">cc counts</text></svg>
          <div className="ov2472-cap">Palindrome aba is too short to count; cc has length 2 and counts</div>
        </div>
        <div className="ov2472-s ov2472-s2">
          <svg viewBox="0 0 340 170" className="ov2472-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="39.0" y="75.0" className="ov2472-t">a</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2472-h"/><text x="83.0" y="75.0" className="ov2472-t">b</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2472-h"/><text x="127.0" y="75.0" className="ov2472-t">a</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="171.0" y="75.0" className="ov2472-t">c</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2472-h"/><text x="215.0" y="75.0" className="ov2472-t">c</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2472-h"/><text x="259.0" y="75.0" className="ov2472-t">a</text><rect x="284" y="50" width="38" height="40" rx="6" className="ov2472-b"/><text x="303.0" y="75.0" className="ov2472-t">b</text><text x="170" y="160" className="ov2472-t">answer 2</text></svg>
          <div className="ov2472-cap">Best non-overlapping count: aba needs length 3 so cc and then bab... answer 2</div>
        </div>
      </div>
      <div className="ov2472-goal">Goal: build a palindrome table, then extend a best-count array one end position at a time using palindromes of length at least k</div>
    </div>
  )
}
