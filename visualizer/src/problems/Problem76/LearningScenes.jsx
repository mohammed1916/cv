// Guided-story scenes for Minimum Window Substring. Every picture is drawn from frames of the same trace the walkthrough steps through.
import { buildTrace, parseInput } from './algorithm.js'

// Scene order. The shared wiring can use these ids and titles for the guided stages.
export const SCENES = [
  { id: 'input-output', title: 'Input and output', stage: 'problem' },
  { id: 'expected-answer', title: 'Expected answer', stage: 'problem' },
  { id: 'req-need-counts', title: 'What t demands', stage: 'requirements' },
  { id: 'req-all-copies', title: 'Every copy must be present', stage: 'requirements' },
  { id: 'req-contiguous', title: 'The answer is one slice', stage: 'requirements' },
  { id: 'edge-empty-t', title: 'Edge: empty t', stage: 'requirements' },
  { id: 'edge-no-window', title: 'Edge: not enough copies', stage: 'requirements' },
  { id: 'edge-exact', title: 'Edge: s equals t', stage: 'requirements' },
  { id: 'edge-extra-copies', title: 'Edge: extra copies', stage: 'requirements' },
  { id: 'impl-setup', title: 'Count the requirements', stage: 'implementation' },
  { id: 'impl-expand', title: 'Expand right', stage: 'implementation' },
  { id: 'impl-best', title: 'Record a shorter window', stage: 'implementation' },
  { id: 'impl-shrink', title: 'Shrink from the left', stage: 'implementation' },
  { id: 'impl-done', title: 'Return the best window', stage: 'implementation' },
]

const SCENE_TEXT = {
  'input-output': 'The input is one string s to search and one string t that lists the letters we need, counted with multiplicity. The output is a contiguous slice of s that contains those letters, or an empty string when no slice does.',
  'expected-answer': 'The answer is the shortest slice that satisfies every count in t. Ties are allowed, so any shortest slice is a valid output. If no slice qualifies, the answer is an empty string.',
  'req-need-counts': 'Only the counts in t matter. Each distinct letter has a need, which is how many copies of it a window must contain. Letters that t does not mention never block a window.',
  'req-all-copies': 'A window covers t only when every letter reaches its full count. Having the right letters with too few copies is not enough, so the window is only valid once the last missing copy arrives.',
  'req-contiguous': 'The window is a continuous run of positions in s. Letters cannot be skipped inside it, so the answer is always a slice that the code can find by moving two ends.',
  'edge-empty-t': 'With an empty t there is nothing to cover, and the code returns an empty string at the first check. The result is a defined answer, not an error.',
  'edge-no-window': 'Here s has only one b, but t needs two. No slice can have two copies of b, so the search runs to the end and returns an empty string.',
  'edge-exact': 'When s is a rearrangement of t and has nothing extra, the only covering window is the whole string. The code should find it and not shrink it further.',
  'edge-extra-copies': 'Extra copies of a letter do not change what t needs. Once a window covers t, the code keeps shrinking while coverage holds, so it drops the surplus and stops at the first letter that is truly required.',
  'impl-setup': 'Before scanning, the code counts the letters of t and records how many distinct letters must be met. The window starts empty, so no requirement is met yet.',
  'impl-expand': 'The right end moves one step. The new letter raises its count in the window, and it counts toward the requirements only when that count reaches its need.',
  'impl-best': 'While every requirement is met, the window is a candidate. The code keeps it only if it is shorter than the best window found so far.',
  'impl-shrink': 'The left end moves one step and removes a letter. If that letter was needed, its count falls below the need, the window stops covering t, and the loop ends.',
  'impl-done': 'After the right end reaches the last letter, the stored best window is the answer. If no window ever covered t, the stored best is still empty.',
}

// Scene id -> the trace phase whose frames it shows.
const PHASE_OF = {
  'impl-setup': 'init',
  'impl-expand': 'expand',
  'impl-best': 'best',
  'impl-shrink': 'shrink',
  'impl-done': 'done',
}

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
const EDGE_EXAMPLES = {
  'edge-empty-t': { label: 'Empty t', input: '{"s":"abc","t":""}' },
  'edge-no-window': { label: 'Two b needed, one b present', input: '{"s":"aab","t":"abb"}' },
  'edge-exact': { label: 'Exact match', input: '{"s":"cab","t":"abc"}' },
  'edge-extra-copies': { label: 'Extra copies of a', input: '{"s":"xaaybzbq","t":"aab"}' },
}

// Inputs used when the current run does not reach the frame a scene needs.
const FALLBACK = {
  'req-all-copies': '{"s":"xaybzb","t":"ab"}',
  'req-contiguous': '{"s":"xaybzb","t":"ab"}',
}

const traceFor = input => buildTrace(parseInput(input))

// Uses the current run when it reaches a matching frame, otherwise an authored sample run.
function sourceFor(run, test, fallbackInput) {
  if (run?.frames?.some(test)) return run
  return traceFor(fallbackInput)
}

const CELL = {
  fontFamily: 'monospace', textAlign: 'center', minWidth: 26, padding: '4px 4px', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
}

// The string as tiles. The window is shaded, its ends are marked, and the best window is outlined.
function StringTiles({ text, left = 0, right = -1, best = null, label = 'String' }) {
  const hasWindow = right >= left
  const inBest = index => best && index >= best.start && index <= best.end
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((letter, index) => {
      const inWindow = hasWindow && index >= left && index <= right
      const marks = [hasWindow && index === left ? 'L' : '', hasWindow && index === right ? 'R' : ''].join('')
      return <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
        <small style={{ minHeight: 14, fontWeight: 700 }}>{marks}</small>
        <span style={{
          ...CELL,
          background: inWindow ? 'var(--primary)' : CELL.background,
          color: inWindow ? 'var(--on-primary, #fff)' : CELL.color,
          outline: inBest(index) ? '2px solid var(--text)' : 'none',
          outlineOffset: 1,
        }}>{letter}</span>
        <small style={{ fontSize: '0.7em', opacity: 0.7 }}>{index}</small>
      </span>
    })}
  </div>
}

// Need against have for each distinct letter of t. A row turns to 'met' when the window has enough copies.
function NeedTable({ need, have = {} }) {
  const letters = Object.keys(need)
  if (!letters.length) return <p><em>t is empty, so there are no requirements.</em></p>
  return <table style={{ borderCollapse: 'collapse', fontSize: '0.9em', margin: '8px 0' }}>
    <thead><tr>{['Letter', 'Need', 'In window', 'Status'].map(h => <th key={h} scope="col" style={{ textAlign: 'left', padding: '2px 8px' }}>{h}</th>)}</tr></thead>
    <tbody>{letters.map(letter => {
      const count = have[letter] || 0
      const met = count >= need[letter]
      return <tr key={letter}>
        <td style={{ padding: '2px 8px', fontFamily: 'monospace' }}>{letter}</td>
        <td style={{ padding: '2px 8px' }}>{need[letter]}</td>
        <td style={{ padding: '2px 8px' }}>{count}</td>
        <td style={{ padding: '2px 8px', fontWeight: met ? 700 : 400 }}>{met ? 'met' : `short by ${need[letter] - count}`}</td>
      </tr>
    })}</tbody>
  </table>
}

// One frame of the real trace: the string, the window, the counts and the best window.
function FrameState({ run, frame }) {
  return <div>
    <StringTiles text={run.input.s} left={frame.left} right={frame.right} best={frame.best} label="Window state" />
    <p>
      Requirements met: <output>{frame.formed}</output> of {frame.required}.{' '}
      Window: <output>{frame.right >= frame.left ? `[${frame.left}, ${frame.right}]` : 'empty'}</output>.{' '}
      Best: <output>{frame.best ? `"${frame.best.value}"` : 'none yet'}</output>.
    </p>
    <NeedTable need={frame.need} have={frame.have} />
    <p>{frame.message}</p>
  </div>
}

function Outcome({ run }) {
  return <>
    <p>Input s: <output>{run.input.s || 'empty'}</output>, required letters t: <output>{run.input.t || 'empty'}</output>.</p>
    <StringTiles text={run.input.s} label="Input s" />
    <p>Result for the current input: <output>{run.result === '' ? 'empty string' : run.result}</output></p>
  </>
}

function ExpectedAnswer({ run }) {
  const best = run.frames[run.frames.length - 1]?.best ?? null
  return <>
    <StringTiles text={run.input.s} best={best} label="Answer in s" />
    <p>{best ? <>The shortest covering slice is <output>{best.value}</output>, which starts at index {best.start}.</> : <>No slice of s covers t, so the answer is <output>empty string</output>.</>}</p>
  </>
}

function NeedCounts({ run }) {
  const init = run.frames.find(frame => frame.phase === 'init')
  return <>
    <p>t = <output>{run.input.t || 'empty'}</output></p>
    {init ? <NeedTable need={init.need} /> : <p>No requirements for this input.</p>}
    <p>{init ? `${init.required} distinct letter${init.required === 1 ? '' : 's'} must be met.` : ''}</p>
  </>
}

function AllCopies({ run }) {
  const test = f => f.phase === 'expand' && f.formed === f.required
  const source = sourceFor(run, test, FALLBACK['req-all-copies'])
  const frame = source.frames.find(test)
  return <>
    <p>{source === run ? 'The first moment every requirement is met in this run:' : 'Sample for this idea:'}</p>
    <FrameState run={source} frame={frame} />
  </>
}

function Contiguous({ run }) {
  const test = f => f.phase === 'best'
  const source = sourceFor(run, test, FALLBACK['req-contiguous'])
  const frame = source.frames.find(test)
  return <>
    <p>{source === run ? 'A covering window found in this run:' : 'Sample for this idea:'}</p>
    <StringTiles text={source.input.s} left={frame.left} right={frame.right} best={frame.best} label="Contiguous window" />
    <p>The shaded run is one unbroken slice of s, and its value is <output>{frame.best.value}</output>.</p>
  </>
}

// Authored edge example with its own trace. Shows the input and the result it produces.
function EdgeExample({ sceneId }) {
  const example = EDGE_EXAMPLES[sceneId]
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: s = <output>{sample.input.s}</output>, t = <output>{sample.input.t || 'empty'}</output></p>
    <StringTiles text={sample.input.s} best={sample.frames[sample.frames.length - 1]?.best ?? null} label="Edge example letters" />
    <p>Result for this example: <output>{sample.result === '' ? 'empty string' : sample.result}</output></p>
  </section>
}

// Shows every frame of one phase, so each pseudocode step has a picture for every time it runs.
function PhaseFrames({ run, phase, emptyText }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>{emptyText}</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <FrameState run={run} frame={frame} />
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (PHASE_OF[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseFrames run={run} phase={PHASE_OF[id]} emptyText="This step does not run for the current input." />
  </>

  if (id.startsWith('edge-') && EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ExpectedAnswer run={run} />
  </>

  if (id === 'req-need-counts') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NeedCounts run={run} />
  </>

  if (id === 'req-all-copies') return <>
    <p>{SCENE_TEXT[id]}</p>
    <AllCopies run={run} />
  </>

  if (id === 'req-contiguous') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Contiguous run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// One step per scene. Frame-driven scenes get one step per frame, so the narration comes from the same run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: 'This step does not run for the current input.' }]
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
