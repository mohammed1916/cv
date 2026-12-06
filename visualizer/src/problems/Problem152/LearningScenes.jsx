// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames for one part of the loop: start, candidates, update, record, done.

const PHASE_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-candidates': frame => frame.phase === 'candidates',
  'impl-update': frame => frame.phase === 'update',
  'impl-record': frame => frame.phase === 'record',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a JSON array of integers from -10 to 10. The output is the largest product of any contiguous subarray. An empty subarray is not allowed, so the answer always comes from at least one value.',
  'req-contiguous': 'Only neighbouring values form a subarray. Skipping a value is not allowed, so each candidate product is built by extending the segment that ends at the current index.',
  'req-negative-flips': 'A negative value turns the smallest product so far into the largest one. Keeping only the running maximum would lose that option, so the running minimum is tracked too.',
  'edge-zero': 'A zero makes every product through it equal to 0. Both running values then reset to 0, and the next value starts a fresh segment.',
  'intuition-two-running-values': 'At each index, the largest and smallest products ending there are enough to find the next largest and smallest. Every other segment is dominated by these two.',
  'chosen-strategy': 'The solution keeps running max, running min and best while it reads the array once. Time is O(n) and space is O(1).',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the first value in all three variables, because it is the only subarray seen so far.',
  'impl-candidates': 'Extend the running max and running min by the current value, and keep the value alone as a third candidate.',
  'impl-update': 'The largest candidate becomes the new running max and the smallest becomes the new running min.',
  'impl-record': 'Compare the running max with the best answer so far and keep the larger one.',
  'impl-done': 'Every value has been read, so the best recorded product is the answer.',
}

const CELL_STYLE = {
  base: { minWidth: 36, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  negative: { background: '#fee2e2', color: '#0f172a' },
  zero: { background: '#f3f4f6', color: '#0f172a' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
}

// The array with the current index highlighted. Negative and zero values have their own colours.
function ValueStrip({ values, currentIndex }) {
  return <div aria-label="Array values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {values.map((value, index) => {
      const role = index === currentIndex ? 'current' : value < 0 ? 'negative' : value === 0 ? 'zero' : 'plain'
      return <span key={index} style={{ ...CELL_STYLE.base, ...CELL_STYLE[role] }}>
        <strong>{value}</strong>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// The three candidates for the current value, tagged when they become the running max or min.
function Candidates({ step }) {
  const candidates = step.candidates ?? []
  if (!candidates.length) return null
  const settled = step.phase !== 'candidates'
  return <div aria-label="Candidates" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <span>num, curMax × num, curMin × num:</span>
    {candidates.map((value, index) => {
      const tag = settled && value === step.curMax ? 'max' : settled && value === step.curMin ? 'min' : ''
      return <output key={index} style={{ padding: '2px 8px', borderRadius: 4, fontFamily: 'monospace', border: '1px solid var(--border)', fontWeight: 700, background: tag === 'max' ? '#dcfce7' : tag === 'min' ? '#fee2e2' : 'var(--surface)', color: tag === 'max' ? '#15803d' : tag === 'min' ? '#991b1b' : 'var(--text)' }}>
        {value}{tag ? ` (${tag})` : ''}
      </output>
    })}
  </div>
}

// The three running values, always shown in the same order.
function RunningValues({ step }) {
  const boxes = [['curMax', step.curMax], ['curMin', step.curMin], ['best', step.best]]
  return <div aria-label="Running values" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, margin: '8px 0' }}>
    {boxes.map(([label, value]) => <div key={label} style={{ padding: 8, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>
      <span style={{ fontSize: '0.8em' }}>{label}</span> <strong>{value}</strong>
    </div>)}
  </div>
}

// Shows the frames of one phase for the current run, with the array and running values for each.
function PhaseFrames({ run, filter, emptyText }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p><em>{emptyText}</em></p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <ValueStrip values={run.input} currentIndex={frame.index} />
    <Candidates step={frame} />
    <RunningValues step={frame} />
  </li>)}</ol>
}

// Shows the whole run once the answer is known, with the best value at each index as the scan progresses.
function FinalSummary({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <ValueStrip values={run.input} currentIndex={-1} />
    <p>Maximum product for the current input: <output>{last.best}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (PHASE_FILTERS[id]) {
    return <PhaseFrames run={run} filter={PHASE_FILTERS[id]} emptyText="This step does not run for the current input." />
  }
  if (id === 'impl-done') return <FinalSummary run={run} />

  const text = SCENE_TEXT[id]
  if (text) return <p>{text}</p>
  return null
}

// Each beat is one frame, so the narration describes the same operation the picture shows.
// Scenes without a trace-driven phase get a single beat of authored text.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = PHASE_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
