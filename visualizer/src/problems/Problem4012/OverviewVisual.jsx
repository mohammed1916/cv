const CSS = `
.ov4012{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4012 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4012-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4012-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4012-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4012-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4012-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4012-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4012-s{opacity:0;animation:ov4012-w 16s infinite}
.ov4012-c0{animation-delay:0s}
.ov4012-c1{animation-delay:4s}
.ov4012-c2{animation-delay:8s}
.ov4012-c3{animation-delay:12s}
@keyframes ov4012-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4012 *{animation:none!important}.ov4012-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const q = [5, 2, 7]
  return (
    <figure className="ov4012" aria-label="A shift budget fed through a queue of tasks, carrying partial progress forward and counting what remains">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {q.map((x, i) => (
          <g key={i}>
            <rect className="ov4012-b" x={34 + i * 70} y={40} width={56} height={34} rx={6} />
            <text className="ov4012-t" x={62 + i * 70} y={57}>{'task ' + x}</text>
          </g>
        ))}
        <rect className="ov4012-hi ov4012-s ov4012-c1" x={30} y={36} width={66} height={42} rx={8} />
        <text className="ov4012-d ov4012-s ov4012-c1" x={62} y={96}>budget 4 finishes part of task 5</text>
        <text className="ov4012-d ov4012-s ov4012-c2" x={160} y={120}>leftover progress 1 carries to the next shift</text>
        <text className="ov4012-cap ov4012-s ov4012-c0" x={160} y={154}>Each shift adds budget to the front of the queue</text>
        <text className="ov4012-cap ov4012-s ov4012-c1" x={160} y={154}>Work is applied to the front task</text>
        <text className="ov4012-cap ov4012-s ov4012-c2" x={160} y={154}>Partial progress carries forward</text>
        <text className="ov4012-cap ov4012-s ov4012-c3 ov4012-e" x={160} y={174}>Goal: unfinished task count after each shift</text>
      </svg>
      <figcaption>Feed a shift budget through a queue of tasks, carrying partial progress forward, and count what is still unfinished after each shift.</figcaption>
    </figure>
  )
}
