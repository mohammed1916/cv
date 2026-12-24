const css = `
.ov2416{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2416-title{font-size:0.9rem;color:var(--text-dim)}
.ov2416-stage{display:grid}
.ov2416-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2416-svg{width:100%;height:auto;max-height:190px}
.ov2416-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2416-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2416-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2416-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2416-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2416-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2416-f{fill:var(--primary)}
.ov2416-p{transform-box:fill-box;transform-origin:center;animation:ov2416-pulse 1.6s ease-in-out infinite}
.ov2416-m{animation:ov2416-mv 2s ease-in-out infinite}
.ov2416-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2416-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2416-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2416-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2416-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2416-s0{animation-name:ov2416-k0}
@keyframes ov2416-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2416-s1{animation-name:ov2416-k1}
@keyframes ov2416-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2416-s2{animation-name:ov2416-k2}
@media (prefers-reduced-motion: reduce){.ov2416-s{animation:none!important;opacity:0}.ov2416-s2{animation:none!important;opacity:1}.ov2416-m,.ov2416-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2416" role="img" aria-label="Sum of Prefix Scores of Strings: count how many words share each prefix once, then a word's score is the sum of the counts along its own prefixes">
      <style>{css}</style>
      <div className="ov2416-title">Sum of Prefix Scores of Strings</div>
      <div className="ov2416-stage">
        <div className="ov2416-s ov2416-s0">
          <svg viewBox="0 0 340 170" className="ov2416-svg" role="presentation"><rect x="40" y="50" width="64" height="40" rx="6" className="ov2416-b"/><text x="72.0" y="75.0" className="ov2416-t">a 2</text><rect x="110" y="50" width="64" height="40" rx="6" className="ov2416-b"/><text x="142.0" y="75.0" className="ov2416-t">ab 2</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2416-b"/><text x="212.0" y="75.0" className="ov2416-t">abc 1</text><rect x="250" y="50" width="64" height="40" rx="6" className="ov2416-b"/><text x="282.0" y="75.0" className="ov2416-t">b 1</text></svg>
          <div className="ov2416-cap">Words: ab, abc, b. Prefix counts: a 2, ab 2, abc 1, b 1</div>
        </div>
        <div className="ov2416-s ov2416-s1">
          <svg viewBox="0 0 340 170" className="ov2416-svg" role="presentation"><rect x="40" y="50" width="64" height="40" rx="6" className="ov2416-h"/><text x="72.0" y="75.0" className="ov2416-t">a 2</text><rect x="110" y="50" width="64" height="40" rx="6" className="ov2416-h"/><text x="142.0" y="75.0" className="ov2416-t">ab 2</text><text x="170" y="130" className="ov2416-d">score of ab = 4</text></svg>
          <div className="ov2416-cap">Score of ab: prefix a (2) plus prefix ab (2) = 4</div>
        </div>
        <div className="ov2416-s ov2416-s2">
          <svg viewBox="0 0 340 170" className="ov2416-svg" role="presentation"><rect x="40" y="50" width="64" height="40" rx="6" className="ov2416-h"/><text x="72.0" y="75.0" className="ov2416-t">a 2</text><rect x="110" y="50" width="64" height="40" rx="6" className="ov2416-h"/><text x="142.0" y="75.0" className="ov2416-t">ab 2</text><rect x="180" y="50" width="64" height="40" rx="6" className="ov2416-h"/><text x="212.0" y="75.0" className="ov2416-t">abc 1</text><text x="170" y="160" className="ov2416-t">score of abc = 5</text></svg>
          <div className="ov2416-cap">Score of abc: 2 + 2 + 1 = 5</div>
        </div>
      </div>
      <div className="ov2416-goal">Goal: count how many words share each prefix once, then a word's score is the sum of the counts along its own prefixes</div>
    </div>
  )
}
