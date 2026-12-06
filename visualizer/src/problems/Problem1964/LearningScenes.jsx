import { Fragment } from 'react'
import { buildTrace } from './algorithm'
import { edgeExamples, sceneExample } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

// Shows one authored example as heights above the answer it produces.
function ExampleRow({ obstacles }) {
  const { result } = buildTrace({ obstacles })
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example heights">{obstacles.map((h, i) => <span key={i} style={chip}>{h}</span>)}</div>
    <output aria-label="Answer for this example">{`Answer: [${result.join(', ')}]`}</output>
  </div>
}

// Trace beat: the sorted tails list with each binary-search probe marked (lo, hi, mid), then the cell the obstacle writes.
function PlaceState({ step }) {
  const probes = step.probes ?? []
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>obstacle {step.x} at index {step.i}: binary search over the sorted tails finds position {step.pos}</small>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.max(1, step.tails.length)}, auto)`, gap: 4, justifyItems: 'center' }} aria-label="Tails list with search probes">
      {step.tails.map((h, k) => {
        const hits = probes.filter(p => p.mid === k)
        const written = k === step.pos
        return <Fragment key={k}>
          <span style={{ ...chip, fontWeight: written ? 700 : 400, outline: written ? '2px solid var(--text)' : 'none' }} aria-label={`tails[${k}] = ${h}`}>{h}</span>
          <small style={{ minHeight: 16 }}>{hits.map((p, j) => <span key={j} style={{ marginRight: 2 }} aria-label={`probe at ${k}: ${p.goRight ? 'not taller, search right' : 'taller, search left'}`}>{p.goRight ? '→' : '←'}</span>)}{written ? ' written' : ''}</small>
        </Fragment>
      })}
    </div>
    <small aria-label="Search probes">{probes.length === 0 ? 'no probes: the list is empty' : probes.map((p, j) => `probe ${j + 1}: lo=${p.lo} hi=${p.hi} mid=${p.mid} ${p.goRight ? 'tails[mid] <= ' + step.x + ', lo moves right' : 'tails[mid] > ' + step.x + ', hi moves left'}`).join('; ')}</small>
    <div style={row} aria-label="Answers so far">{step.ans.map((a, k) => <span key={k} style={{ ...chip, outline: k === step.i ? '2px solid var(--text)' : 'none' }}>{a}</span>)}</div>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step?.phase === 'place') return <PlaceState step={beat.step} />
  if (beat?.step?.phase === 'done') return <output aria-label="Result">{`Answer: [${beat.step.ans.join(', ')}]`}</output>
  if (sceneExample[scene.id]) return <ExampleRow obstacles={edgeExamples[sceneExample[scene.id]]} />
  if (scene.id === 'edge-empty') return <p role="note">Empty input is rejected by the input check.</p>
  if (scene.id === 'input-output' && run) return <div style={row} aria-label="Current heights">{run.input.obstacles.map((h, i) => <span key={i} style={chip}>{h}</span>)}</div>
  return null
}
