// Overview visual for Problem 1646: Get Maximum in Generated Array. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1646-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1646-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1646-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1646-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1646-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1646-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1646-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1646-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1646-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1646-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1646-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1646-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1646-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1646-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1646-stack{display:grid;justify-items:center;width:100%}
.p1646-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1646-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1646-s0{animation-name:p1646-s0}.p1646-s1{animation-name:p1646-s1}.p1646-s2{animation-name:p1646-s2}.p1646-s3{animation-name:p1646-s3}
.p1646-f1,.p1646-f2,.p1646-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1646-f1{animation-name:p1646-f1}.p1646-f2{animation-name:p1646-f2}.p1646-f3{animation-name:p1646-f3}
@media (prefers-reduced-motion: reduce){.p1646-wrap *{animation:none!important}.p1646-c{opacity:0}.p1646-c.p1646-s0{opacity:1}.p1646-f1,.p1646-f2,.p1646-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1646-wrap">
        <svg className="p1646-svg" viewBox="0 0 380 140" role="img" aria-label="Each index is built from earlier halves">
<text x="46" y="14" className="p1646-d">0</text>
<text x="102" y="14" className="p1646-d">1</text>
<text x="158" y="14" className="p1646-d">2</text>
<text x="214" y="14" className="p1646-d">3</text>
<text x="270" y="14" className="p1646-d">4</text>
<text x="326" y="14" className="p1646-d">5</text>
<g className="p1646-box"><rect x="24" y="22" width="44" height="34" rx="6" className="p1646-box"/><text x="46.0" y="39.0" className="p1646-t">0</text></g>
<g className="p1646-box"><rect x="80" y="22" width="44" height="34" rx="6" className="p1646-box"/><text x="102.0" y="39.0" className="p1646-t">1</text></g>
<g className="p1646-box"><rect x="136" y="22" width="44" height="34" rx="6" className="p1646-box"/><text x="158.0" y="39.0" className="p1646-t">1</text></g>
<g className="p1646-box"><rect x="192" y="22" width="44" height="34" rx="6" className="p1646-box"/><text x="214.0" y="39.0" className="p1646-t">2</text></g>
<g className="p1646-box"><rect x="248" y="22" width="44" height="34" rx="6" className="p1646-box"/><text x="270.0" y="39.0" className="p1646-t">1</text></g>
<g className="p1646-box"><rect x="304" y="22" width="44" height="34" rx="6" className="p1646-box"/><text x="326.0" y="39.0" className="p1646-t">3</text></g>
<g className="p1646-f1"><text x="60" y="76" className="p1646-d">index 2 copies index 1</text><text x="172" y="76" className="p1646-d">index 3 = index 1 + index 2</text></g>
<g className="p1646-f2"><text x="60" y="94" className="p1646-d">index 4 copies index 2</text><text x="172" y="94" className="p1646-d">index 5 = index 2 + index 3</text></g>
<g className="p1646-f3"><rect x="262" y="104" width="120" height="26" rx="13" className="p1646-hi"/><text x="322" y="117" className="p1646-t">maximum 3</text></g>
        </svg>
        <div className="p1646-stack">
        <p className="p1646-c p1646-s0">Start with index 0 = 0 and index 1 = 1.</p>
        <p className="p1646-c p1646-s1">Even index 2 copies index 1 = 1. Odd index 3 adds index 1 and index 2 = 2.</p>
        <p className="p1646-c p1646-s2">Index 4 copies index 2 = 1. Index 5 adds index 2 and index 3 = 3.</p>
        <p className="p1646-c p1646-s3">The largest value written is 3: that is the answer.</p>
        </div>
        <p className="p1646-goal">Goal: build the array from its halves and return the largest value it contains.</p>
      </div>
    </>
  )
}
