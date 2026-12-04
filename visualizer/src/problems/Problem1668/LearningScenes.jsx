import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps'

export { getLearningSteps } from './learningSteps'

// Each scene shows its own concrete picture: the current run's sequence and candidate, or an edge example.
function Candidates({ run }) {
  const { sequence, word } = run.input
  const top = Math.floor(sequence.length / word.length)
  return <div style={{ display: 'grid', gap: 6 }}>
    {Array.from({ length: top + 1 }, (_, k) => top - k).map(k => {
      const candidate = word.repeat(k)
      const hit = sequence.includes(candidate)
      return <div key={k} data-count={k} style={{ fontFamily: 'monospace', display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ minWidth: 70 }}>{k} cop{k === 1 ? 'y' : 'ies'}</span>
        <span>{candidate || '(empty)'}</span>
        <span style={{ color: 'var(--text-dim)' }}>{hit ? 'appears' : 'missing'}</span>
      </div>
    })}
  </div>
}

function Edge({ id }) {
  const example = EDGE_EXAMPLES.find(item => item.id === id)
  if (!example) return null
  const { sequence, word } = example.input
  const result = buildTrace(example.input).result
  return <div style={{ display: 'grid', gap: 6 }}>
    <small style={{ color: 'var(--text-dim)' }}>Example: {example.label}</small>
    <code>{JSON.stringify({ sequence, word })}</code>
    <span>Answer for this example: <strong>{result}</strong></span>
  </div>
}

const EDGE_SCENE = { 'req-absent': 'absent', 'req-overlap': 'overlap', 'req-longer': 'longer', 'req-single': 'single', 'req-whole': 'whole' }

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Sequence: <code>{run.input.sequence}</code> (length {run.input.sequence.length}). Word: <code>{run.input.word}</code> (length {run.input.word.length}).</p>
    <p>The answer is the largest count that appears.</p>
  </>
  if (id === 'expected-output') return <p>Answer: <strong>{run.result}</strong></p>
  if (EDGE_SCENE[id]) return <Edge id={EDGE_SCENE[id]} />
  if (id === 'req-contiguous') return <p>The check is a substring test, so <code>abxab</code> does not contain <code>abab</code>.</p>
  if (id === 'req-largest-first' || id === 'intuition-grow' || id === 'intuition-count-down' || id === 'intuition-stop' || id === 'chosen-count-down' || id === 'alt-count-up' || id === 'alt-test-all' || id === 'alt-every-start') return <Candidates run={run} />
  if (id === 'req-zero') return <p>The empty candidate matches every sequence, so the loop always has a final answer.</p>
  if (id.startsWith('impl-')) return <p>{run.frames.filter(frame => frame.phase === { 'impl-start': 'start', 'impl-try': 'try', 'impl-found': 'found', 'impl-done': 'done' }[id]).length} trace step(s) for this phase.</p>
  return <Candidates run={run} />
}
