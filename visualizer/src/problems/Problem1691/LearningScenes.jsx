import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Boxes as given and as sorted, so each scene shows the same numbers the trace uses.
function BoxTable({ boxes }) {
  return <table className="guided-table">
    <thead><tr><th>Box</th><th>Sides</th><th>Sorted</th></tr></thead>
    <tbody>{boxes.map((box, i) => <tr key={i}>
      <td>{i + 1}</td><td>{box.join(' x ')}</td><td>{[...box].sort((a, b) => a - b).join(' x ')}</td>
    </tr>)}</tbody>
  </table>
}

// Each box drawn as three bars, one per side, scaled to 100. Sides are shown in sorted order, so the tallest bar is the height.
// The current box is highlighted, and the chain of boxes in the best stack is marked.
function BoxBars({ boxes, current = -1, chain = null, best = null, from = null, label }) {
  if (!boxes?.length) return null
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'grid', gap: 4 }}>
      {boxes.map((box, i) => {
        const hot = i === current
        const inChain = chain?.some(c => c.join() === box.join())
        return <div key={i} style={{
          display: 'grid', gridTemplateColumns: '90px 1fr 70px', gap: 8, alignItems: 'center', padding: '3px 8px',
          fontFamily: 'monospace', borderRadius: 6, border: `1px solid ${hot ? 'var(--primary)' : 'var(--border)'}`,
          background: inChain ? 'var(--surface2)' : 'transparent', color: 'var(--text)',
        }}>
          <span>{box.join('x')}</span>
          <span style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 28 }}>
            {box.map((side, k) => <span key={k} title={`side ${side}`} style={{
              display: 'inline-block', width: 18, height: Math.max(4, side * 0.28), borderRadius: 3,
              background: k === 2 ? 'var(--primary)' : 'var(--border)',
            }} />)}
          </span>
          <span>{best ? `best ${best[i]}` : ''}{from && from[i] >= 0 ? ` <- ${from[i] + 1}` : ''}</span>
        </div>
      })}
    </div>
    <figcaption>Bars show the sorted sides, smallest to largest. The darkest bar is the height. {chain ? 'Shaded rows form the tallest stack.' : ''}</figcaption>
  </figure>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const boxes = run?.input ?? []
  const showBoxes = ['input-output', 'rotations', 'sorted-sides', 'sort'].includes(scene.id)
  return <>
    {beats.map((beat, k) => <div key={k}>
      <p>{beat.narration}</p>
      {beat.step?.snapshot && <BoxBars
        label={`${scene.title} step ${k + 1}`}
        boxes={beat.step.snapshot.ordered ?? beat.step.snapshot.boxes}
        current={beat.step.snapshot.current ?? -1}
        best={beat.step.snapshot.best}
        from={beat.step.snapshot.from}
        chain={beat.step.snapshot.chain}
      />}
    </div>)}
    {showBoxes && boxes.length > 0 && <BoxTable boxes={boxes} />}
    {run?.result !== undefined && (scene.id === 'expected-output' || scene.id === 'done' || scene.id === 'chosen-approach') &&
      <output aria-label="Result">Tallest stack: {run.result}</output>}
  </>
}
