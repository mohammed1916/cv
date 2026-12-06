// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { parseInput, buildTrace } from './algorithm.js'

// Authored sample inputs. They are not copied from any statement.
const FALLBACK_MAIN = '{"operations":[{"type":"insert","val":4},{"type":"insert","val":9},{"type":"insert","val":4},{"type":"delete","val":4},{"type":"insert","val":6},{"type":"getRandom"},{"type":"delete","val":9},{"type":"getRandom"}]}'
const FALLBACK_LAST = '{"operations":[{"type":"insert","val":5},{"type":"insert","val":7},{"type":"delete","val":7},{"type":"getRandom"}]}'
const FALLBACK_MISSING = '{"operations":[{"type":"insert","val":4},{"type":"delete","val":9},{"type":"getRandom"}]}'

export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-set-semantics', title: 'Set rules' },
  { id: 'req-random-uniform', title: 'Uniform random' },
  { id: 'intuition-two-structures', title: 'Two structures' },
  { id: 'impl-insert', title: 'Insert step' },
  { id: 'impl-delete', title: 'Delete swap' },
  { id: 'impl-random', title: 'Random pick' },
  { id: 'edge-delete-last', title: 'Delete the last value' },
  { id: 'edge-missing', title: 'Missing delete' },
  { id: 'expected-answer', title: 'Results' },
]

const SCENE_TEXT = {
  'input-output': 'The input is an object with one field, operations, which is a list of insert, delete and getRandom steps. The output is one result per step: a boolean for insert and delete, and a stored value for getRandom. The set starts empty.',
  'req-set-semantics': 'A set never holds two copies of a value, so insert of a value already present returns false. Delete of a value that is absent returns false too. Both checks are needed before any change is made.',
  'req-random-uniform': 'getRandom must return each stored value with equal chance. Picking a uniform index in an array that holds exactly the stored values gives that guarantee. A map alone cannot be sampled uniformly, which is why an array is also kept.',
  'intuition-two-structures': 'The array holds the values, so a random index picks one uniformly. The map holds each value\'s index, so delete can find a value in one lookup. Both must agree after every step.',
  'edge-delete-last': 'When the deleted value is already the last element, its slot and the last slot are the same. No real move is needed, and the array simply shrinks by one.',
  'edge-missing': 'A value that was never inserted is not a key in the map. Delete returns false and leaves the array untouched.',
  'expected-answer': 'Each step appends one result. The results below are the answers this run gives, in order, so you can check them against the operations.',
}

const CELL = { border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', minWidth: 40 }

// The array as slots with indices. Highlights mark the swap slot, the random pick and the last slot.
function Slots({ array, swapIndex, pickIndex }) {
  if (!array.length) return <p><em>the array is empty</em></p>
  return <div aria-label="Array slots" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {array.map((value, index) => {
      const hot = index === swapIndex ? { background: '#fde68a', color: '#0f172a', fontWeight: 700 }
        : index === pickIndex ? { background: '#bbf7d0', color: '#0f172a', fontWeight: 700 }
          : { background: 'var(--surface)', color: 'var(--text)' }
      const last = index === array.length - 1 ? { borderStyle: 'dashed' } : {}
      return <span key={index} style={{ ...CELL, ...hot, ...last }}>
        <small style={{ display: 'block', fontSize: '0.7em' }}>[{index}]</small>
        <strong>{value}</strong>
      </span>
    })}
  </div>
}

// The map from value to index. Only pairs present at this step are shown.
function MapChips({ entries }) {
  if (!entries.length) return <p><em>the map is empty</em></p>
  return <div aria-label="Value to index map" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {entries.map(([value, index]) => <span key={value} style={{ ...CELL, background: 'var(--primary)', color: 'var(--on-primary, #fff)' }}>
      {value} → {index}
    </span>)}
  </div>
}

function FrameView({ frame }) {
  return <li>
    <p><strong>{frame.message}</strong></p>
    <Slots array={frame.array} swapIndex={frame.swapIndex} pickIndex={frame.pickIndex} />
    <MapChips entries={frame.indexOf} />
    <p>{frame.why}</p>
  </li>
}

// Runs the same frame tests on the current run, or on an authored sample when the run lacks that step.
function framesFor(run, test, fallback) {
  const own = run.frames.filter(test)
  if (own.length) return own
  return buildTrace(parseInput(fallback)).frames.filter(test)
}

const isOp = type => frame => frame.op?.type === type

function Outcome({ run }) {
  return <>
    <ol aria-label="Operations and results">
      {run.input.operations.map((op, index) => <li key={index}>
        <code>{op.type}{op.val === undefined ? '' : `(${op.val})`}</code> → <output>{String(run.result[index])}</output>
      </li>)}
    </ol>
  </>
}

function ResultsRow({ run }) {
  return <p>Results in order: <output>{run.result.map(value => String(value)).join(', ')}</output></p>
}

function EdgeSample({ input }) {
  const sample = buildTrace(parseInput(input))
  const last = sample.frames.at(-1)
  return <>
    <Slots array={last.array} swapIndex={null} pickIndex={null} />
    <MapChips entries={last.indexOf} />
    <ol>{sample.frames.filter(frame => frame.op).map((frame, index) => <FrameView key={index} frame={frame} />)}</ol>
  </>
}

// Beats are one per frame for implementation scenes, so each frame gets its own picture and narration.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const frameBeats = (test, fallback) => framesFor(run, test, fallback)
    .map(frame => ({ title: scene.title, narration: `${frame.message} ${frame.why}`, frame }))
  if (scene.id === 'impl-insert') return frameBeats(isOp('insert'), FALLBACK_MAIN)
  if (scene.id === 'impl-delete') return frameBeats(isOp('delete'), FALLBACK_MAIN)
  if (scene.id === 'impl-random') return frameBeats(isOp('getRandom'), FALLBACK_MAIN)
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'impl-insert' || id === 'impl-delete' || id === 'impl-random') {
    const test = id === 'impl-insert' ? isOp('insert') : id === 'impl-delete' ? isOp('delete') : isOp('getRandom')
    const frames = framesFor(run, test, FALLBACK_MAIN)
    return <ol>{frames.map((frame, index) => <FrameView key={index} frame={frame} />)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {id === 'input-output' ? <Outcome run={run} /> : <ResultsRow run={run} />}
  </>

  if (id === 'req-set-semantics') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{framesFor(run, frame => frame.phase === 'duplicate' || frame.phase === 'absent', FALLBACK_MAIN)
      .map((frame, index) => <FrameView key={index} frame={frame} />)}</ol>
  </>

  if (id === 'req-random-uniform') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{framesFor(run, frame => frame.phase === 'random', FALLBACK_MAIN)
      .map((frame, index) => <FrameView key={index} frame={frame} />)}</ol>
  </>

  if (id === 'intuition-two-structures') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameView frame={framesFor(run, frame => frame.phase === 'append' && frame.result === true, FALLBACK_MAIN)[0]
      ?? buildTrace(parseInput(FALLBACK_MAIN)).frames.find(frame => frame.phase === 'append')} />
  </>

  if (id === 'edge-delete-last') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeSample input={FALLBACK_LAST} />
  </>

  if (id === 'edge-missing') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeSample input={FALLBACK_MISSING} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
