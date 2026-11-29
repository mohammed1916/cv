// Unique scene for Problem 42: bars drawn to scale, water stacked above each bar as it is
// counted, the two pointers and the running maxima that set the limiting wall.
export default function TrappingRainWaterScene({ run, step }) {
  const heights = step.height
  const maxHeight = Math.max(1, ...heights, ...step.filled.map((water, index) => heights[index] + water))
  const scale = 140 / maxHeight
  return <div className="trw-scene">
    <div className="trw-bars" role="img" aria-label={`bars with water; total ${step.water}`}>
      {heights.map((height, index) => {
        const water = step.filled[index]
        const pointer = index === step.left ? 'L' : index === step.right ? 'R' : ''
        const current = index === step.activeIndex
        return <div key={index} className="trw-col">
          <span className="trw-water-label">{water > 0 ? water : ''}</span>
          <div className="trw-stack" style={{ height: `${Math.max(1, (height + water) * scale)}px` }}>
            {water > 0 ? <div className="trw-water" style={{ height: `${water * scale}px` }} /> : null}
            <div className={`trw-bar${current ? ' trw-bar--current' : ''}`} style={{ height: `${Math.max(height * scale, 1)}px` }} />
          </div>
          <small>{height}</small>
          <em>{pointer}</em>
        </div>
      })}
    </div>
    <div className="trw-stats">
      <span>leftMax {step.leftMax}</span>
      <span>rightMax {step.rightMax}</span>
      <span>water {step.water}</span>
      <span>left {step.left}, right {step.right}</span>
    </div>
    <style>{`
      .trw-scene{display:flex;flex-direction:column;gap:10px}
      .trw-bars{display:flex;align-items:flex-end;gap:4px;overflow-x:auto;padding-top:14px}
      .trw-col{display:flex;flex-direction:column;align-items:center;min-width:18px;flex:1 0 18px}
      .trw-col small{font-size:11px}
      .trw-col em{font-style:normal;font-weight:700;font-size:11px;color:#b45309;min-height:14px}
      .trw-water-label{font-size:10px;color:#0369a1;min-height:12px}
      .trw-stack{width:100%;display:flex;flex-direction:column;justify-content:flex-end}
      .trw-water{width:100%;background:#7dd3fc;border:1px solid #0284c7;box-sizing:border-box;color:#0f172a;}
      .trw-bar{width:100%;background:#94a3b8}
      .trw-bar--current{background:#fbbf24;color:#0f172a;}
      .trw-stats{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;font-weight:700}
    `}</style>
  </div>
}
