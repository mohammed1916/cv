// Overview visual for Problem 1642: Furthest Building You Can Reach. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1642-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1642-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1642-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1642-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1642-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1642-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1642-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1642-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1642-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1642-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1642-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1642-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1642-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1642-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1642-stack{display:grid;justify-items:center;width:100%}
.p1642-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1642-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1642-s0{animation-name:p1642-s0}.p1642-s1{animation-name:p1642-s1}.p1642-s2{animation-name:p1642-s2}.p1642-s3{animation-name:p1642-s3}
.p1642-f1,.p1642-f2,.p1642-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1642-f1{animation-name:p1642-f1}.p1642-f2{animation-name:p1642-f2}.p1642-f3{animation-name:p1642-f3}
@media (prefers-reduced-motion: reduce){.p1642-wrap *{animation:none!important}.p1642-c{opacity:0}.p1642-c.p1642-s0{opacity:1}.p1642-f1,.p1642-f2,.p1642-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1642-wrap">
        <svg className="p1642-svg" viewBox="0 0 360 160" role="img" aria-label="Climbs: largest get ladders, rest cost bricks">
<rect x="24" y="90" width="40" height="40" rx="4" className="p1642-box"/><text x="44" y="84" className="p1642-d">4</text><text x="44" y="146" className="p1642-d">b0</text>
<rect x="90" y="70" width="40" height="60" rx="4" className="p1642-box"/><text x="110" y="64" className="p1642-d">6</text><text x="110" y="146" className="p1642-d">b1</text>
<rect x="156" y="100" width="40" height="30" rx="4" className="p1642-box"/><text x="176" y="94" className="p1642-d">3</text><text x="176" y="146" className="p1642-d">b2</text>
<rect x="222" y="40" width="40" height="90" rx="4" className="p1642-box"/><text x="242" y="34" className="p1642-d">9</text><text x="242" y="146" className="p1642-d">b3</text>
<rect x="288" y="80" width="40" height="50" rx="4" className="p1642-box"/><text x="308" y="74" className="p1642-d">5</text><text x="308" y="146" className="p1642-d">b4</text>
<g className="p1642-f1"><rect x="24" y="70" width="40" height="20" rx="4" className="p1642-hi"/><text x="110" y="20" className="p1642-t">ladder on climb 2</text></g>
<g className="p1642-f2"><text x="242" y="20" className="p1642-t">climb 6 takes the ladder</text><text x="242" y="36" className="p1642-d">climb 2 pays 2 bricks: 1 left</text></g>
<g className="p1642-f3"><rect x="284" y="76" width="48" height="58" rx="6" className="p1642-hi" style={{fill:"none"}}/><text x="308" y="64" className="p1642-t">last reached</text></g>
<text x="10" y="8" className="p1642-d" style={{textAnchor:"start"}}>bricks 3 at start</text>
        </svg>
        <div className="p1642-stack">
        <p className="p1642-c p1642-s0">Start on building 0 with 3 bricks and 1 ladder.</p>
        <p className="p1642-c p1642-s1">The first climb is 4 to 6, a rise of 2. It takes the only ladder.</p>
        <p className="p1642-c p1642-s2">The climb 3 to 9 is 6. Now the smaller climb of 2 must pay 2 bricks: 1 brick left.</p>
        <p className="p1642-c p1642-s3">Downhill steps are free. The last building is reached.</p>
        </div>
        <p className="p1642-goal">Goal: go as far as possible, using ladders on the biggest climbs and bricks on the rest.</p>
      </div>
    </>
  )
}
