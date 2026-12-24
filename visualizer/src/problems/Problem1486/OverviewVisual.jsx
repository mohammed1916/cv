// Overview visual for Problem 1486: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1486-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1486-svg{width:100%;max-width:440px;height:auto;display:block}
.p1486-g{opacity:0;animation:p1486-st 8s infinite}
.p1486-d1{animation-delay:2s}.p1486-d2{animation-delay:4s}.p1486-d3{animation-delay:6s}
.p1486-tk{opacity:0;animation:p1486-mv 8s ease-in-out infinite}
.p1486-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1486-cap>div{grid-area:1/1;opacity:0;animation:p1486-st 8s infinite}
.p1486-cap>div:nth-child(2){animation-delay:2s}.p1486-cap>div:nth-child(3){animation-delay:4s}.p1486-cap>div:nth-child(4){animation-delay:6s}
.p1486-goal{color:var(--text);font-weight:600;text-align:center}
.p1486-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1486-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1486-b{fill:var(--surface2);stroke:var(--border)}
.p1486-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1486-e{stroke:var(--border);stroke-width:2}
.p1486-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1486-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1486-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1486-g,.p1486-cap>div,.p1486-tk,.p1486-cur,.p1486-a,.p1486-bb{animation:none!important}.p1486-cap>div{opacity:0}.p1486-cap>div:last-child{opacity:1}.p1486-g{opacity:0}.p1486-g.p1486-d3{opacity:1}.p1486-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const nums = [3, 5, 7, 9]
  const cx = i => 50 + i * 70
  const steps = ['0 xor 3 = 3', '3 xor 5 = 6', '6 xor 7 = 1', '1 xor 9 = 8']
  const cls = ['p1486-g', 'p1486-g p1486-d1', 'p1486-g p1486-d2', 'p1486-g p1486-d3']
  return (
    <>
      <style>{CSS}</style>
      <div className="p1486-wrap">
        <svg className="p1486-svg" viewBox="0 0 360 180" role="img" aria-label="Values start, start plus 2, and so on are XOR-folded into one running result">
          <text x="180" y="22" className="p1486-l">n = 4, start = 3: nums[i] = start + 2i</text>
          {nums.map((v, i) => (
            <g key={i}>
              <rect x={cx(i) - 22} y="50" width="44" height="34" rx="6" className="p1486-b" />
              <text x={cx(i)} y="67" className="p1486-t">{v}</text>
              <text x={cx(i)} y="98" className="p1486-l">nums[{i}]</text>
            </g>
          ))}
          {nums.map((v, i) => (
            <g key={'h' + i} className={cls[i]}>
              <rect x={cx(i) - 22} y="50" width="44" height="34" rx="6" className="p1486-h" />
              <text x={cx(i)} y="67" className="p1486-t">{v}</text>
              <text x="180" y="138" className="p1486-t">{steps[i]}</text>
            </g>
          ))}
        </svg>
        <div className="p1486-cap">
          <div>Start the result at 0, then XOR in nums[0] = 3</div>
          <div>XOR in 5: the result becomes 6</div>
          <div>XOR in 7: the result becomes 1</div>
          <div>XOR in 9: the result becomes 8, the answer</div>
        </div>
        <div className="p1486-goal">Goal: XOR every value of the array into one running result</div>
      </div>
    </>
  )
}
