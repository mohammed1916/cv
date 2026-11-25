import './Problem360Scene.css'

// Unique scene for Problem 360: the parabola with the two pointer ends highlighted, and the output filling from one side.
// Reads only the frame it receives.
export default function SortTransformedScene({ run, step }) {
  const { nums, a, b, c } = run.input
  const f = x => a * x * x + b * x + c
  const xs = [...nums]
  const ys = step.transformed
  const minX = Math.min(...xs), maxX = Math.max(...xs)
  const minY = Math.min(...ys), maxY = Math.max(...ys)
  const W = 320, H = 180, pad = 16
  const sx = x => pad + (maxX === minX ? 0.5 : (x - minX) / (maxX - minX)) * (W - 2 * pad)
  const sy = y => H - pad - (maxY === minY ? 0.5 : (y - minY) / (maxY - minY)) * (H - 2 * pad)
  const curve = Array.from({ length: 41 }, (_, i) => {
    const x = minX + ((maxX - minX) * i) / 40
    return `${sx(x)},${sy(f(x))}`
  }).join(' ')
  return <div className="st-scene">
    <section aria-label="Parabola">
      <h4>f(x) = {a}x² + {b}x + {c}</h4>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Transformed curve with the current ends marked" className="st-plot">
        <polyline points={curve} className="st-curve" />
        {nums.map((x, index) => {
          const isLeft = index === step.left && step.left <= step.right
          const isRight = index === step.right && step.left <= step.right
          const cls = isLeft || isRight ? 'st-point st-point--end' : 'st-point'
          return <circle key={index} cx={sx(x)} cy={sy(ys[index])} r={isLeft || isRight ? 5 : 3} className={cls} />
        })}
      </svg>
      <p className="st-muted">
        {step.lv !== null && step.lv !== undefined
          ? `Left end ${nums[step.left]} → ${step.lv}; right end ${nums[step.right]} → ${step.rv}`
          : 'Ends are shown on the curve as pointers move inward.'}
      </p>
    </section>
    <section aria-label="Output array">
      <h4>Output ({step.result.filter(v => v !== null).length} of {nums.length} filled)</h4>
      <div className="st-slots">
        {step.result.map((value, index) => (
          <span key={index} className={`st-slot${value === null ? '' : ' st-slot--filled'}${index === step.pos && step.phase !== 'done' ? ' st-slot--next' : ''}`}>
            {value === null ? '·' : value}
          </span>
        ))}
      </div>
    </section>
    <section aria-label="Input array">
      <h4>Sorted input</h4>
      <div className="st-slots">
        {nums.map((x, index) => (
          <span key={index} className={`st-slot${index === step.left && step.left <= step.right ? ' st-slot--left' : ''}${index === step.right && step.left <= step.right ? ' st-slot--right' : ''}`}>{x}</span>
        ))}
      </div>
      <p className="st-muted">Left pointer {step.left}, right pointer {step.right}, output slot {step.pos}.</p>
    </section>
  </div>
}
