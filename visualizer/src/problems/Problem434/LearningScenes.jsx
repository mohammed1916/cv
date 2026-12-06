// Guided-learning scenes for Problem 434. Each picture is drawn from one trace frame of the same run,
// or from an authored sample run when the current run never reaches that kind of frame.
import { buildTrace, parseInput } from './algorithm'

const SAMPLE = 'hi there'

const MARK_STYLE = {
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  start: { background: '#86efac', borderColor: '#16a34a', color: '#0f172a' },
  inside: { background: '#dbeafe', borderColor: '#0ea5e9', color: '#0f172a' },
  space: { background: '#f3f4f6', borderStyle: 'dashed', color: '#0f172a' },
}

const CELL = { minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '4px 5px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }

export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'What the count means' },
  { id: 'req-space-separator', title: 'Spaces separate segments' },
  { id: 'req-run-start', title: 'Where a segment starts' },
  { id: 'impl-start', title: 'Start the count' },
  { id: 'impl-space', title: 'Skip a space' },
  { id: 'impl-segment', title: 'Count a new segment' },
  { id: 'impl-inside', title: 'Continue a segment' },
  { id: 'impl-done', title: 'Read the count' },
  { id: 'edge-leading-spaces', title: 'Leading and repeated spaces' },
  { id: 'edge-spaces-only', title: 'Spaces only' },
  { id: 'intuition-left-neighbour', title: 'Why the left neighbour is enough' },
]

// Authored inputs for the edge scenes. They use only plain letters and spaces.
export const EDGE_EXAMPLES = {
  'edge-leading-spaces': { label: 'Leading, trailing and repeated spaces', input: '  ab   cd  ' },
  'edge-spaces-only': { label: 'Spaces only', input: '   ' },
}

const TEXT = {
  'input-output': 'The input is one string of letters, digits, symbols and spaces. The output is a single number, the count of segments.',
  'expected-answer': 'A segment is a run of characters that are not spaces, and runs are separated by one or more spaces. The count is the number of such runs, so the answer is never the number of characters.',
  'req-space-separator': 'A space never starts a segment, so it is only a separator. Each space in this example is drawn with a dashed border.',
  'req-run-start': 'The first character of every segment has a space or the start of the string on its left. Counting those positions counts the segments, and the later characters of a run are not counted.',
  'impl-start': 'Start with count 0, before any character has been read.',
  'impl-space': 'This character is a space, so it cannot start a segment. The count stays the same and the scan moves on.',
  'impl-segment': 'This character is not a space and its left neighbour is a space or the start, so a segment starts here. The count goes up by one.',
  'impl-inside': 'This character is not a space and its left neighbour is not a space, so it continues a segment already counted. The count does not change.',
  'impl-done': 'Every character has been checked, so the count is final and it is the answer.',
  'edge-leading-spaces': 'Leading and repeated spaces add no segments, because only a non-space character after a space starts one. The trace below shows that the extra spaces are skipped.',
  'edge-spaces-only': 'With only spaces there is no non-space character, so no segment starts and the answer is 0. This case checks that the scan never counts a space.',
  'intuition-left-neighbour': 'The scan only needs the character just before the current one, so one pass with one comparison per character is enough. No character has to be remembered beyond that.',
}

const PHASE_OF = {
  'impl-start': 'init',
  'impl-space': 'space',
  'impl-segment': 'segment',
  'impl-inside': 'inside',
  'impl-done': 'done',
}

// Returns the run to draw: the current run when it has a frame of this phase, otherwise the sample run.
function runWithPhase(run, phase) {
  if (run.frames.some(frame => frame.phase === phase)) return run
  return buildTrace(parseInput(SAMPLE))
}

// Frames for a scene: every frame of the matching phase, or the phase's sample frames for the implementation scenes.
function framesFor(scene, run) {
  const phase = PHASE_OF[scene.id]
  return run.frames.filter(frame => frame.phase === phase)
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = TEXT[scene.id]
  if (PHASE_OF[scene.id]) {
    const frames = framesFor(scene, run)
    if (!frames.length) {
      const sample = buildTrace(parseInput(SAMPLE))
      return sample.frames.filter(frame => frame.phase === PHASE_OF[scene.id]).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
    }
    return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  if (EDGE_EXAMPLES[scene.id]) {
    const sample = buildTrace(parseInput(EDGE_EXAMPLES[scene.id].input))
    return [{ title: scene.title, narration: text, frame: sample.frames.at(-1) }]
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

// One character cell per input character, coloured by its mark in the frame.
function CharStrip({ text, marks, pointer, label }) {
  if (!text.length) return <p><em>the string is empty</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 3, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((ch, i) => {
      const mark = marks?.[i] ?? null
      const style = { ...CELL, ...(MARK_STYLE[mark ?? 'kept'] ?? MARK_STYLE.kept), outline: pointer === i ? '2px solid #f59e0b' : 'none' }
      return <span key={i} style={style}>
        <span>{ch === ' ' ? '␣' : ch}</span>
        <small style={{ fontSize: '0.7em' }}>{i}</small>
      </span>
    })}
  </div>
}

function Legend() {
  return <p style={{ fontSize: 12 }}>
    <span style={{ ...MARK_STYLE.start, padding: '0 6px', border: '1px solid #16a34a' }}>segment start</span>{' '}
    <span style={{ ...MARK_STYLE.inside, padding: '0 6px', border: '1px solid #0ea5e9' }}>inside segment</span>{' '}
    <span style={{ ...MARK_STYLE.space, padding: '0 6px', border: '1px dashed var(--border)' }}>space</span>
  </p>
}

// Shows the trace frame that matches the scene, so the picture is the state of that exact step.
function FrameView({ run, phase }) {
  const source = runWithPhase(run, phase)
  const frame = source.frames.find(item => item.phase === phase) ?? source.frames.at(-1)
  return <>
    <CharStrip label="Character scan" text={source.input} marks={frame.marks} pointer={frame.pointer} />
    <Legend />
    <p>Count now: <output>{frame.count}</output>{frame.pointer !== null && frame.pointer !== undefined ? <> at index <output>{frame.pointer}</output></> : null}</p>
  </>
}

function Outcome({ run }) {
  const last = run.frames.at(-1)
  return <>
    <CharStrip label="Final scan" text={run.input} marks={last.marks} />
    <Legend />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function NeighbourCheck({ run }) {
  const source = runWithPhase(run, 'segment')
  const frame = source.frames.find(item => item.phase === 'segment') ?? source.frames.at(-1)
  const compare = frame.compare
  return <>
    <CharStrip label="Neighbour check" text={source.input} marks={frame.marks} pointer={frame.pointer} />
    {compare ? <p>{compare.left.label}: <output>{compare.left.value}</output>. {compare.verdict}</p> : <p>{frame.why}</p>}
  </>
}

function EdgeTrace({ scene }) {
  const example = EDGE_EXAMPLES[scene.id]
  const sample = buildTrace(parseInput(example.input))
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <CharStrip label="Example scan" text={sample.input} marks={last.marks} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = TEXT[id] ?? scene.title

  if (EDGE_EXAMPLES[id]) return <>
    <p>{text}</p>
    <EdgeTrace scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-space-separator' || id === 'req-run-start' || id === 'impl-done') return <>
    <p>{text}</p>
    <FrameView run={run} phase={id === 'impl-done' ? 'done' : id === 'req-space-separator' ? 'space' : 'segment'} />
  </>

  if (id === 'impl-start') return <>
    <p>{text}</p>
    <FrameView run={run} phase="init" />
  </>

  if (id === 'impl-space') return <>
    <p>{text}</p>
    <FrameView run={run} phase="space" />
  </>

  if (id === 'impl-segment') return <>
    <p>{text}</p>
    <NeighbourCheck run={run} />
  </>

  if (id === 'impl-inside') return <>
    <p>{text}</p>
    <FrameView run={run} phase="inside" />
  </>

  if (id === 'intuition-left-neighbour') return <>
    <p>{text}</p>
    <NeighbourCheck run={run} />
  </>

  return <p>{text}</p>
}
