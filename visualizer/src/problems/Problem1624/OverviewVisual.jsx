// Overview visual: for each letter, measure the gap between its first and last occurrence. Own wording; loops and stops under reduced motion.
const CSS = `.p1624-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1624-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1624-t{fill:var(--text);font-size:16px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1624-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1624-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1624-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1624-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1624-in{fill:color-mix(in srgb,var(--primary) 14%,transparent);stroke:var(--primary);stroke-width:1.5}
.p1624-arc{fill:none;stroke:var(--primary);stroke-width:2}
.p1624-k{opacity:0}
.p1624-k1{animation:p1624-a 8s linear infinite}
.p1624-k2{animation:p1624-b 8s linear infinite}
.p1624-k3{animation:p1624-c 8s linear infinite}
.p1624-k4{animation:p1624-d 8s linear infinite}
.p1624-caps{display:grid;min-height:40px;text-align:center}
.p1624-cap{grid-area:1/1;font-size:12px}
.p1624-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1624-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1624-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1624-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1624-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1624-k{animation:none!important;opacity:0}.p1624-k4{opacity:1}}`

const s = 'abca'
const cx = i => 50 + i * 65
const Y = 70

// Cell for one letter; fill variant depends on the step.
function Cell({ ch, i, cls }) {
  return (
    <g>
      <rect x={cx(i) - 22} y={Y - 22} width="44" height="44" rx="6" className={cls} />
      <text x={cx(i)} y={Y} className="p1624-t">{ch}</text>
    </g>
  )
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1624-wrap">
        <svg className="p1624-svg" viewBox="0 0 300 150" role="img" aria-label="The string abca with an arc joining the two a letters and the two letters between them highlighted">
          {[...s].map((ch, i) => <Cell key={i} ch={ch} i={i} cls="p1624-n" />)}
          <g className="p1624-k p1624-k1">
            <Cell ch="a" i={0} cls="p1624-h" />
            <text x="150" y="130" className="p1624-d">first a at index 0</text>
          </g>
          <g className="p1624-k p1624-k2">
            <Cell ch="a" i={3} cls="p1624-h" />
            <path d={`M${cx(0)} ${Y - 26} Q${cx(1.5)} 5 ${cx(3)} ${Y - 26}`} className="p1624-arc" />
            <text x="150" y="130" className="p1624-d">second a at index 3: the gap between</text>
          </g>
          <g className="p1624-k p1624-k3">
            <Cell ch="b" i={1} cls="p1624-in" />
            <Cell ch="c" i={2} cls="p1624-in" />
            <text x="150" y="130" className="p1624-r">length = 3 - 0 - 1 = 2  (bc)</text>
          </g>
          <g className="p1624-k p1624-k4">
            <text x="150" y="130" className="p1624-r">best over all repeated letters = 2</text>
          </g>
        </svg>
        <div className="p1624-caps">
          <div className="p1624-cap p1624-k p1624-k1">Note where the letter a first appears.</div>
          <div className="p1624-cap p1624-k p1624-k2">Find its next appearance; the stretch strictly between them is the candidate.</div>
          <div className="p1624-cap p1624-k p1624-k3">Count the letters between: b and c, so the length is 2.</div>
          <div className="p1624-cap p1624-k p1624-k4">Repeat for each letter that appears twice and keep the longest; here it is 2.</div>
        </div>
        <div className="p1624-goal">Goal: the longest run of letters that sits strictly between two equal letters, or -1 if no letter repeats.</div>
      </div>
    </>
  )
}
