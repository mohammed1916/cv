// Scenes for the guided story of Ugly Number. Every picture is drawn from trace frames of the run it is given,
// or from an authored sample run when the current input never reaches that operation.
import { buildTrace, parseInput } from './algorithm.js'

export const SCENE_IDS = ['ugly-start', 'ugly-reject', 'ugly-try-factor', 'ugly-divide', 'ugly-verdict']

const FACTORS = [2, 3, 5]

// Authored sample inputs for scenes the current run may not reach. They are not taken from the problem statement.
const SAMPLE_REJECT = -6
const SAMPLE_NOT_UGLY = 98

const NARRATION = {
  'ugly-start': 'An ugly number has no prime factor other than 2, 3 and 5. The method removes every 2, then every 3, then every 5. If 1 is left at the end, the number was ugly.',
  'ugly-reject': 'Zero and negative numbers are never ugly, so the function returns false before any division happens.',
  'ugly-try-factor': 'Each allowed factor is tested against the current value. A factor that does not divide evenly is finished, and the loop moves on to the next factor.',
  'ugly-divide': 'When the factor divides evenly, it is removed and the same factor is tested again. The value gets smaller each time.',
  'ugly-verdict': 'After 2, 3 and 5 have all been tried, the value is compared with 1. Exactly 1 means every prime factor was an allowed one.',
}

const BOX = { fontFamily: 'monospace', padding: '4px 10px', borderRadius: 6, border: '1px solid var(--border)' }
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// The three allowed factors, with the one being tried highlighted.
function FactorRow({ current }) {
  return <div aria-label="Allowed factors" style={{ display: 'flex', gap: 6, margin: '8px 0' }}>
    {FACTORS.map(factor => <span key={factor} style={{ ...BOX, ...(factor === current ? HOT : {}) }}>÷ {factor}</span>)}
  </div>
}

// The value now. In a rejected run it is shown as not positive.
function ValueBox({ value, rejected = false }) {
  return <div aria-label="Current value" style={{ ...BOX, display: 'inline-block', fontSize: 26, fontWeight: 700, color: rejected ? '#b91c1c' : 'var(--text)' }}>{value}</div>
}

// The start value followed by each value produced by a division, up to the frame being shown.
function DivisionTrail({ source, frame }) {
  const upto = source.frames.indexOf(frame)
  const values = [source.input, ...source.frames.slice(0, upto + 1).filter(item => item.phase === 'divide').map(item => item.value)]
  return <div aria-label="Division trail" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0', fontFamily: 'monospace' }}>
    {values.map((value, index) => <span key={index} style={{ ...BOX, ...(index === values.length - 1 ? HOT : {}) }}>{value}</span>)}
  </div>
}

// Shows the remainder test for the current factor, which is the decision the trace frame records.
function RemainderCheck({ frame }) {
  const remainder = frame.value % frame.factor
  return <p aria-label="Remainder check">
    {frame.value} mod {frame.factor} = <output>{remainder}</output>. {remainder === 0 ? 'The factor divides evenly.' : 'The factor does not divide evenly, so this factor is finished.'}
  </p>
}

export default function LearningScenes({ scene, run, beat }) {
  const source = beat?.run ?? run
  const frame = beat?.frame
  const text = NARRATION[scene.id] ?? scene.title
  if (!source || !frame) return <p>{text}</p>

  if (scene.id === 'ugly-start') return <>
    <p>{text}</p>
    <FactorRow />
    <ValueBox value={source.input} />
  </>

  if (scene.id === 'ugly-reject') return <>
    <p>{text}</p>
    <ValueBox value={source.input} rejected />
    <p>The value {source.input} is not positive, so the result is <output>{String(source.result)}</output>.</p>
  </>

  if (scene.id === 'ugly-try-factor') return <>
    <p>{text}</p>
    <FactorRow current={frame.factor} />
    <ValueBox value={frame.value} />
    <RemainderCheck frame={frame} />
    <DivisionTrail source={source} frame={frame} />
  </>

  if (scene.id === 'ugly-divide') return <>
    <p>{text}</p>
    <FactorRow current={frame.factor} />
    <ValueBox value={frame.value} />
    <DivisionTrail source={source} frame={frame} />
  </>

  if (scene.id === 'ugly-verdict') return <>
    <p>{text}</p>
    <ValueBox value={frame.value} />
    <p aria-label="Final comparison">Value left <output>{frame.value}</output> compared with target <output>1</output>: the answer is <output>{String(frame.output)}</output>.</p>
    <DivisionTrail source={source} frame={frame} />
  </>

  return <p>{text}</p>
}

// One beat per trace frame the scene describes. Edge scenes fall back to an authored sample run.
export function getLearningSteps({ scene, run }) {
  const text = NARRATION[scene.id]
  if (!text) return []
  const beat = (frame, source) => ({ title: scene.title, narration: `${text} ${frame.message}`, frame, run: source })

  if (scene.id === 'ugly-start') return run ? [beat(run.frames[0], run)] : []

  if (scene.id === 'ugly-reject') {
    const source = run?.frames.some(frame => frame.phase === 'reject') ? run : buildTrace(parseInput(String(SAMPLE_REJECT)))
    return [beat(source.frames.find(frame => frame.phase === 'reject'), source)]
  }

  if (scene.id === 'ugly-try-factor') return run ? run.frames.filter(frame => frame.phase === 'factor').map(frame => beat(frame, run)) : []

  if (scene.id === 'ugly-divide') return run ? run.frames.filter(frame => frame.phase === 'divide').map(frame => beat(frame, run)) : []

  if (scene.id === 'ugly-verdict') {
    const source = run?.frames.some(frame => frame.phase === 'done') ? run : buildTrace(parseInput(String(SAMPLE_NOT_UGLY)))
    return [beat(source.frames.find(frame => frame.phase === 'done'), source)]
  }

  return []
}
