// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene order for the guided story. The story guide wiring uses these ids.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-merge', title: 'Neighbours merge into one number' },
  { id: 'enter', title: 'Visit each letter' },
  { id: 'choose-abbreviate', title: 'Skip a letter into the count' },
  { id: 'choose-keep', title: 'Keep a letter and write the count' },
  { id: 'record-result', title: 'Finish a path' },
  { id: 'done', title: 'Every path is recorded' },
  { id: 'edge-single-letter', title: 'One letter' },
  { id: 'edge-no-abbreviation', title: 'Two letters with no run' },
]

// Scenes that replay the frames of one phase of the trace.
const PHASE_SCENES = {
  enter: 'enter',
  'choose-abbreviate': 'choose-abbreviate',
  'choose-keep': 'choose-keep',
  'record-result': 'record-result',
  done: 'done',
}

// Narration for every scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is one word of letters, kept short so the picture stays readable. The output is every way to replace some runs of letters with their lengths. A word of n letters has 2 to the power n answers, one for each choice of letters to abbreviate.',
  'req-merge': 'Two neighbouring abbreviated letters form one run, so they become one number. For example, abbreviating both letters of ab gives 2, not 11. A number always sits between the kept letters, so the output stays unambiguous.',
  enter: 'Each call to backtrack starts at one index with the prefix written so far and the pending count. The first call starts with an empty prefix and a count of zero. Every later call continues from the letters already decided.',
  'choose-abbreviate': 'Abbreviating the current letter adds one to the pending count and writes nothing yet. The count keeps growing while letters are skipped, so a run of skipped letters becomes one number later.',
  'choose-keep': 'Keeping the current letter first writes the pending count as digits, if there is one, and then the letter itself. The count then resets to zero, because the run has ended.',
  'record-result': 'When every letter has been decided, the pending count is flushed as digits and the finished string is stored. Each path through the recursion ends in exactly one stored string.',
  done: 'Every path has reached the end, so the list holds every generalized abbreviation. The list has one entry per path, and no path is written twice.',
  'edge-single-letter': 'With one letter there are only two paths: keep the letter, or abbreviate it to 1. This case checks that the count is flushed at the end of the word.',
  'edge-no-abbreviation': 'With two letters that are both kept, no digits are written and the word comes back unchanged. The path that abbreviates both letters gives the single number 2.',
}

// The authored examples for the two edge scenes. They are separate from the learner's input.
const EDGE_INPUTS = {
  'edge-single-letter': 'x',
  'edge-no-abbreviation': 'pq',
}

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  pending: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  keep: { background: 'var(--surface)', color: 'var(--text)' },
  abbr: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  current: { outline: '2px solid var(--primary)', outlineOffset: 2 },
}

const CAPTION = { pending: '', keep: 'kept', abbr: 'counted' }

// One row of letters. Each cell shows whether the letter is still open, counted into a run, or kept.
function LetterStrip({ label, chars }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {chars.map(cell => <span key={cell.idx} style={{ ...CELL_STYLE.base, ...CELL_STYLE[cell.state], ...(cell.isCurrent ? CELL_STYLE.current : null) }}>
      <span>{cell.ch}</span>
      {CAPTION[cell.state] && <small style={{ fontSize: '0.7em' }}>{CAPTION[cell.state]}</small>}
    </span>)}
  </div>
}

// The strings completed so far, in the order the recursion finished them.
function Results({ items, highlight }) {
  if (!items.length) return <p><em>none yet</em></p>
  return <div aria-label="Completed abbreviations" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    {items.map((text, index) => <code key={`${index}-${text}`} style={{ padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)', background: index === highlight ? 'var(--primary)' : 'var(--surface)', color: index === highlight ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{text || 'empty'}</code>)}
  </div>
}

// Shows what the current frame has built: the prefix, the pending count, and the letter index.
function Building({ frame }) {
  if (frame.phase === 'done') return <p>Finished: the recursion has returned.</p>
  const preview = frame.phase === 'record-result' ? frame.recorded : `${frame.partial}${frame.count > 0 ? frame.count : ''}`
  return <p>
    Prefix so far: <output>{frame.partial || '(empty)'}</output>, pending count <b>{frame.count}</b>, index <b>{frame.index}</b>.
    {' '}Text if the path stopped here: <output>{preview || '(empty)'}</output>.
  </p>
}

// Draws the frames of one phase in order. Long traces show the first few and say how many are hidden.
const SHOW_LIMIT = 12
function PhaseFrames({ frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const shown = frames.slice(0, SHOW_LIMIT)
  return <>
    <ol>{shown.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <LetterStrip label={`Letters at step ${index + 1}`} chars={frame.chars} />
      <Building frame={frame} />
      <Results items={frame.results} highlight={frame.highlightResult} />
    </li>)}</ol>
    {frames.length > SHOW_LIMIT && <p><small>{frames.length - SHOW_LIMIT} more frames for this phase are not shown.</small></p>}
  </>
}

// Every completed string for the run, with the total count checked against 2 to the power n.
function Outcome({ run }) {
  const n = run.input.length
  return <>
    <p>Input word: <output>{run.input}</output> with {n} letter{n === 1 ? '' : 's'}.</p>
    <Results items={run.result} highlight={-1} />
    <p>Total paths: {run.result.length}, which equals 2 to the power {n}.</p>
  </>
}

// Shows how neighbouring abbreviated letters merge. Uses a fixed two-letter example.
function MergeExample() {
  const run = buildTrace(parseInput('ab'))
  const patterns = [
    { label: 'Keep both', chars: [['a', 'keep'], ['b', 'keep']], text: 'ab' },
    { label: 'Abbreviate a only', chars: [['a', 'abbr'], ['b', 'keep']], text: '1b' },
    { label: 'Abbreviate b only', chars: [['a', 'keep'], ['b', 'abbr']], text: 'a1' },
    { label: 'Abbreviate both', chars: [['a', 'abbr'], ['b', 'abbr']], text: '2' },
  ]
  return <>
    {patterns.map(pattern => <div key={pattern.label}>
      <LetterStrip label={pattern.label} chars={pattern.chars.map(([ch, state], idx) => ({ ch, state, idx, isCurrent: false }))} />
      <p>{pattern.label} gives <output>{pattern.text}</output>.</p>
    </div>)}
    <p>The four results for ab are {run.result.join(', ')}. The two counted letters merge into 2.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (PHASE_SCENES[id]) {
    const frames = run.frames.filter(frame => frame.phase === PHASE_SCENES[id])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <PhaseFrames frames={frames} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-merge') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MergeExample />
  </>

  if (id.startsWith('edge-')) {
    const sample = buildTrace(parseInput(EDGE_INPUTS[id]))
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>Example word: <output>{sample.input}</output></p>
      <Results items={sample.result} highlight={-1} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Narration and frame for each step of a scene. Phase scenes show one step per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
