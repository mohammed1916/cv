const css = `
.ov2309{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2309-title{font-size:0.9rem;color:var(--text-dim)}
.ov2309-stage{display:grid}
.ov2309-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2309-svg{width:100%;height:auto;max-height:190px}
.ov2309-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2309-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2309-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2309-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2309-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2309-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2309-f{fill:var(--primary)}
.ov2309-p{transform-box:fill-box;transform-origin:center;animation:ov2309-pulse 1.6s ease-in-out infinite}
.ov2309-m{animation:ov2309-mv 2s ease-in-out infinite}
.ov2309-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2309-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2309-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2309-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2309-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2309-s0{animation-name:ov2309-k0}
@keyframes ov2309-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2309-s1{animation-name:ov2309-k1}
@keyframes ov2309-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2309-s2{animation-name:ov2309-k2}
@media (prefers-reduced-motion: reduce){.ov2309-s{animation:none!important;opacity:0}.ov2309-s2{animation:none!important;opacity:1}.ov2309-m,.ov2309-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2309" role="img" aria-label="Greatest English Letter in Upper and Lower Case: find the largest letter whose upper and lower forms both appear in the string">
      <style>{css}</style>
      <div className="ov2309-title">Greatest English Letter in Upper and Lower Case</div>
      <div className="ov2309-stage">
        <div className="ov2309-s ov2309-s0">
          <svg viewBox="0 0 340 170" className="ov2309-svg" role="presentation"><rect x="10" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="27.0" y="75.0" className="ov2309-t">l</text><rect x="50" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="67.0" y="75.0" className="ov2309-t">E</text><rect x="90" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="107.0" y="75.0" className="ov2309-t">e</text><rect x="130" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="147.0" y="75.0" className="ov2309-t">T</text><rect x="170" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="187.0" y="75.0" className="ov2309-t">c</text><rect x="210" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="227.0" y="75.0" className="ov2309-t">O</text><rect x="250" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="267.0" y="75.0" className="ov2309-t">d</text><rect x="290" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="307.0" y="75.0" className="ov2309-t">E</text></svg>
          <div className="ov2309-cap">String: l E e T c O d E</div>
        </div>
        <div className="ov2309-s ov2309-s1">
          <svg viewBox="0 0 340 170" className="ov2309-svg" role="presentation"><rect x="10" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="27.0" y="75.0" className="ov2309-t">l</text><rect x="50" y="50" width="34" height="40" rx="6" className="ov2309-h"/><text x="67.0" y="75.0" className="ov2309-t">E</text><rect x="90" y="50" width="34" height="40" rx="6" className="ov2309-h"/><text x="107.0" y="75.0" className="ov2309-t">e</text><rect x="130" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="147.0" y="75.0" className="ov2309-t">T</text><rect x="170" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="187.0" y="75.0" className="ov2309-t">c</text><rect x="210" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="227.0" y="75.0" className="ov2309-t">O</text><rect x="250" y="50" width="34" height="40" rx="6" className="ov2309-b"/><text x="267.0" y="75.0" className="ov2309-t">d</text><rect x="290" y="50" width="34" height="40" rx="6" className="ov2309-h"/><text x="307.0" y="75.0" className="ov2309-t">E</text></svg>
          <div className="ov2309-cap">Check each letter for its other case: e and E both appear</div>
        </div>
        <div className="ov2309-s ov2309-s2">
          <svg viewBox="0 0 340 170" className="ov2309-svg" role="presentation"><rect x="150" y="110" width="54" height="40" rx="6" className="ov2309-h"/><text x="177.0" y="135.0" className="ov2309-t">E</text></svg>
          <div className="ov2309-cap">E is the largest such letter; T and O have no lowercase partner</div>
        </div>
      </div>
      <div className="ov2309-goal">Goal: find the largest letter whose upper and lower forms both appear in the string</div>
    </div>
  )
}
