const css = `
.ov2347{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2347-title{font-size:0.9rem;color:var(--text-dim)}
.ov2347-stage{display:grid}
.ov2347-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2347-svg{width:100%;height:auto;max-height:190px}
.ov2347-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2347-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2347-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2347-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2347-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2347-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2347-f{fill:var(--primary)}
.ov2347-p{transform-box:fill-box;transform-origin:center;animation:ov2347-pulse 1.6s ease-in-out infinite}
.ov2347-m{animation:ov2347-mv 2s ease-in-out infinite}
.ov2347-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2347-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2347-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2347-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2347-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2347-s0{animation-name:ov2347-k0}
@keyframes ov2347-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2347-s1{animation-name:ov2347-k1}
@keyframes ov2347-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2347-s2{animation-name:ov2347-k2}
@media (prefers-reduced-motion: reduce){.ov2347-s{animation:none!important;opacity:0}.ov2347-s2{animation:none!important;opacity:1}.ov2347-m,.ov2347-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2347" role="img" aria-label="Best Poker Hand: check for a flush first, then grade the hand by the largest number of cards sharing one rank">
      <style>{css}</style>
      <div className="ov2347-title">Best Poker Hand</div>
      <div className="ov2347-stage">
        <div className="ov2347-s ov2347-s0">
          <svg viewBox="0 0 340 170" className="ov2347-svg" role="presentation"><rect x="20" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="48.0" y="75.0" className="ov2347-t">2s</text><rect x="82" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="110.0" y="75.0" className="ov2347-t">2h</text><rect x="144" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="172.0" y="75.0" className="ov2347-t">5s</text><rect x="206" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="234.0" y="75.0" className="ov2347-t">9s</text><rect x="268" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="296.0" y="75.0" className="ov2347-t">9h</text></svg>
          <div className="ov2347-cap">Five cards: two suits, rank values 2 2 5 9 9</div>
        </div>
        <div className="ov2347-s ov2347-s1">
          <svg viewBox="0 0 340 170" className="ov2347-svg" role="presentation"><rect x="20" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="48.0" y="75.0" className="ov2347-t">2s</text><rect x="82" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="110.0" y="75.0" className="ov2347-t">2h</text><rect x="144" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="172.0" y="75.0" className="ov2347-t">5s</text><rect x="206" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="234.0" y="75.0" className="ov2347-t">9s</text><rect x="268" y="50" width="56" height="40" rx="6" className="ov2347-b"/><text x="296.0" y="75.0" className="ov2347-t">9h</text><text x="170" y="140" className="ov2347-d">not all suits equal</text></svg>
          <div className="ov2347-cap">Flush check: suits differ, so no flush</div>
        </div>
        <div className="ov2347-s ov2347-s2">
          <svg viewBox="0 0 340 170" className="ov2347-svg" role="presentation"><rect x="60" y="50" width="56" height="40" rx="6" className="ov2347-h"/><text x="88.0" y="75.0" className="ov2347-t">2</text><rect x="122" y="50" width="56" height="40" rx="6" className="ov2347-h"/><text x="150.0" y="75.0" className="ov2347-t">2</text><rect x="184" y="50" width="56" height="40" rx="6" className="ov2347-h"/><text x="212.0" y="75.0" className="ov2347-t">9</text><rect x="246" y="50" width="56" height="40" rx="6" className="ov2347-h"/><text x="274.0" y="75.0" className="ov2347-t">9</text><text x="170" y="150" className="ov2347-t">best hand: two pairs</text></svg>
          <div className="ov2347-cap">Largest rank group: two pairs (2 and 9), so the hand is graded as a pair-based hand</div>
        </div>
      </div>
      <div className="ov2347-goal">Goal: check for a flush first, then grade the hand by the largest number of cards sharing one rank</div>
    </div>
  )
}
