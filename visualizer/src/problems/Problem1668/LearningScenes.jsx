import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps'

export { getLearningSteps } from './learningSteps'

// The sequence as cells. A highlighted window marks where the candidate first appears (or where a try would look).
function SequenceCells({ sequence, candidate }) {
  const at = candidate ? sequence.indexOf(candidate) : -1
  const end = at >= 0 ? at + candidate.length : -1
  return <div aria-label="Sequence cells" style={{ display: 'flex', gap: 3, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...sequence].map((letter, index) => {
      const inside = at >= 0 && index >= at && index < end
      return <span key={index} style={{
        minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: inside ? 700 : 400,
        background: inside ? 'var(--primary)' : 'var(--surface)', color: inside ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{letter}</span>
    })}
  </div>
}

// Each scene shows its own concrete picture: the current run's sequence and candidate, or an edge example.
function Candidates({ run }) {
  const { sequence, word } = run.input
  const top = Math.floor(sequence.length / word.length)
  return <div style={{ display: 'grid', gap: 6 }}>
    <SequenceCells sequence={sequence} candidate={word.repeat(top)} />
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

// One picture per trace step of an implementation phase: the candidate for that step, against the sequence.
function TraceSteps({ run, phase }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for this input, so the answer is {run.result}.</p>
  return <div style={{ display: 'grid', gap: 10 }}>
    {frames.map((frame, index) => {
      const candidate = frame.snapshot?.candidate
      return <div key={index} data-count={frame.snapshot?.k}>
        <SequenceCells sequence={run.input.sequence} candidate={candidate} />
        <span style={{ fontFamily: 'monospace' }}>count {frame.snapshot?.k ?? 0}: {candidate === null || candidate === undefined ? '-' : (candidate || '(empty)')}</span>
        <span style={{ color: 'var(--text-dim)' }}> {frame.snapshot?.hit ? 'appears' : frame.snapshot?.hit === false ? 'missing' : ''}</span>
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
  if (id === 'impl-start') return <p>The loop starts at <strong>{Math.floor(run.input.sequence.length / run.input.word.length)}</strong> copies, the most that could fit by length.</p>
  if (id === 'impl-try') return <TraceSteps run={run} phase="try" />
  if (id === 'impl-found') return <TraceSteps run={run} phase="found" />
  if (id === 'impl-done') return <p>Return <strong>{run.result}</strong>. The highlighted window in the earlier steps shows where that count first appears.</p>
  return <Candidates run={run} />
}
