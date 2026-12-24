// Overview visual: each key is held from the previous release to its own release; the longest hold wins, with ties going to the larger key. Own wording; loops and stops under reduced motion.
const CSS = `.p1629-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1629-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1629-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1629-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1629-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1629-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1629-h{fill:color-mix(in srgb,var(--primary) 35%,transparent);stroke:var(--primary);stroke-width:2}
.p1629-axis{stroke:var(--border);stroke-width:1}
.p1629-k{opacity:0}
.p1629-k1{animation:p1629-a 8s linear infinite}
.p1629-k2{animation:p1629-b 8s linear infinite}
.p1629-k3{animation:p1629-c 8s linear infinite}
.p1629-k4{animation:p1629-d 8s linear infinite}
.p1629-caps{display:grid;min-height:40px;text-align:center}
.p1629-cap{grid-area:1/1;font-size:12px}
.p1629-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1629-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1629-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1629-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1629-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1629-k{animation:none!important;opacity:0}.p1629-k4{opacity:1}}`

// Example: release times and the keys pressed; the first key starts at time 0.
const releases = [9, 29, 49, 50]
const keys = ['c', 'b', 'c', 'd']
const X = t => 20 + t * 4
const durations = releases.map((r, i) => r - (i === 0 ? 0 : releases[i - 1]))
const segs = releases.map((r, i) => ({ key: keys[i], start: i === 0 ? 0 : releases[i - 1], end: r, dur: durations[i] }))

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1629-wrap">
        <svg className="p1629-svg" viewBox="0 0 250 150" role="img" aria-label="A timeline of four key holds drawn as bars whose lengths are the durations">
          <line x1="20" y1="110" x2="230" y2="110" className="p1629-axis" />
          {segs.map((s, i) => (
            <g key={i}>
              <rect x={X(s.start)} y="70" width={Math.max(X(s.end) - X(s.start), 2)} height="30" rx="3" className="p1629-n" />
              <text x={(X(s.start) + X(s.end)) / 2} y="85" className="p1629-t">{s.key}</text>
            </g>
          ))}
          <g className="p1629-k p1629-k1">
            {segs.map((s, i) => (
              <text key={i} x={(X(s.start) + X(s.end)) / 2} y="55" className="p1629-d">{s.dur}</text>
            ))}
            <text x="125" y="140" className="p1629-d">duration = release minus previous</text>
          </g>
          <g className="p1629-k p1629-k2">
            {[1, 2].map(i => (
              <rect key={i} x={X(segs[i].start)} y="70" width={X(segs[i].end) - X(segs[i].start)} height="30" rx="3" className="p1629-h" />
            ))}
            <text x="125" y="140" className="p1629-d">b and c both held for 20</text>
          </g>
          <g className="p1629-k p1629-k3">
            <rect x={X(segs[2].start)} y="70" width={X(segs[2].end) - X(segs[2].start)} height="30" rx="3" className="p1629-h" />
            <text x="125" y="140" className="p1629-r">tie: c is larger than b, so c wins</text>
          </g>
          <g className="p1629-k p1629-k4">
            <text x="125" y="140" className="p1629-r">answer: c</text>
          </g>
        </svg>
        <div className="p1629-caps">
          <div className="p1629-cap p1629-k p1629-k1">Each bar is how long that key stayed down: the gap since the previous release.</div>
          <div className="p1629-cap p1629-k p1629-k2">Two bars tie for the longest hold, both 20 units long.</div>
          <div className="p1629-cap p1629-k p1629-k3">When durations tie, the larger key letter is the answer, so c beats b.</div>
          <div className="p1629-cap p1629-k p1629-k4">Return c: the longest hold, ties broken toward the larger key.</div>
        </div>
        <div className="p1629-goal">Goal: the key held the longest, and when two tie, the alphabetically larger key.</div>
      </div>
    </>
  )
}
