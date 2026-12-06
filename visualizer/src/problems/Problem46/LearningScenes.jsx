// Guided-learning scenes for Problem 46. Each picture is drawn from the trace frames of the
// current run, or from an authored sample when the run never reaches that frame. Implementation
// scenes show the pseudocode line that each frame highlights.
import { buildTrace, parseInput, code } from './algorithm.js'

// Stage and scene ids for the guided tutorial. storyGuide.json does not carry these yet.
export const guidedTutorial = {
  navigation: { type: 'connected-chain', allowStageJump: true, rememberProgress: true },
  stages: [
    { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
      { id: 'input-output', title: 'Input and output' },
      { id: 'expected-answer', title: 'Expected answer' },
    ] },
    { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: [
      { id: 'req-one-per-position', title: 'Each position once' },
      { id: 'req-full-length', title: 'Complete means full length' },
      { id: 'edge-one-value', title: 'Edge: one value' },
      { id: 'edge-negatives-zero', title: 'Edge: negatives and zero' },
      { id: 'edge-six-values', title: 'Edge: six values' },
    ] },
    { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: [
      { id: 'intuition-depth-choices', title: 'One choice per depth' },
      { id: 'intuition-skip-used', title: 'Skip a used position' },
      { id: 'intuition-undo-restores', title: 'Undo restores the choice' },
    ] },
    { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: [
      { id: 'chosen-strategy', title: 'Chosen strategy' },
    ] },
    { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: [
      { id: 'impl-start', title: 'Start' },
      { id: 'impl-skip', title: 'Skip used' },
      { id: 'impl-choose', title: 'Choose' },
      { id: 'impl-record', title: 'Record' },
      { id: 'impl-undo', title: 'Undo choice' },
      { id: 'impl-done', title: 'Result' },
    ] },
    { id: 'walkthrough', label: 'Walkthrough', title: 'Complete execution', source: 'algorithm-trace' },
  ],
}

const IMPL_PHASE = {
  'impl-start': 'init',
  'impl-skip': 'skip',
  'impl-choose': 'choose',
  'impl-record': 'record',
  'impl-undo': 'unchoose',
  'impl-done': 'done',
}

const IMPL_TEXT = {
  'impl-start': 'Start with an empty path and every position unused.',
  'impl-skip': 'The loop reaches a position that is already marked used, so the value there is already in the path and the loop moves on.',
  'impl-choose': 'The position is free, so its value joins the path and its used flag is set before the recursive call.',
  'impl-record': 'The path has one value for every position, so it is a complete ordering and a copy is stored.',
  'impl-undo': 'The recursive call has returned, so the last value leaves the path and its position is free for the next loop step.',
  'impl-done': 'The search has tried every choice, so the recorded orderings are the answer.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of distinct integers. The output is every ordering that uses each integer exactly once, so a list of n values has n! orderings.',
  'expected-answer': 'The answer is a list of orderings, each one a full-length list. The order of the orderings follows the order of the input positions, which is why the result is stable.',
  'req-one-per-position': 'Each position can be used once in an ordering. A position that is already in the path is marked used, and the search must not pick it again.',
  'req-full-length': 'An ordering is complete only when its length equals the number of input values. Shorter paths keep growing, and only a full path is recorded.',
  'edge-one-value': 'With one value there is one position and one ordering. The search chooses that value, records it, and undoes the choice. No other branch exists.',
  'edge-negatives-zero': 'Negative values and zero are ordinary values here. They are compared only for equality, so the same search works for every integer in the range.',
  'edge-six-values': 'Six distinct values give 6! = 720 orderings, the largest case allowed. The search still follows the same choose, record and undo steps, just more of them.',
  'intuition-depth-choices': 'Each level of the search picks one value for the next position. Stepping deeper adds one value to the path, and returning undoes it, so the search is a tree of choices.',
  'intuition-skip-used': 'A used position must not be chosen again, because it would repeat a value in the ordering. The loop checks the used flag and continues without recursing.',
  'intuition-undo-restores': 'After a branch finishes, its value is removed and its position is marked free. The next loop step then sees the same state the previous step saw, apart from the value it chose.',
  'chosen-strategy': 'Backtracking chooses one free position at each depth, records full paths, and undoes each choice. Every ordering is produced exactly once, in the order of the input positions.',
}

const factorial = n => (n <= 1 ? 1 : n * factorial(n - 1))

const traceFor = input => buildTrace(parseInput(input))

// Finds the first frame that matches test in the run. If the run never reaches it, uses an authored sample.
function pickFrame(run, test, fallbackInput) {
  const own = run.frames.find(test)
  if (own) return { nums: run.input, frame: own }
  const sample = traceFor(fallbackInput)
  return { nums: sample.input, frame: sample.frames.find(test) }
}

const ROW = { display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'flex-start', margin: '6px 0' }

const CHIP = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  path: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  used: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700 },
  free: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', outline: '3px solid #f59e0b', outlineOffset: 1 },
}

// The current path, then every input position with its used flag. The active position is outlined.
function StateBoard({ nums, path, used, active = -1 }) {
  return <div aria-label="Path and positions">
    <div><small>Current path</small>
      <div style={ROW}>{path.length
        ? path.map((value, i) => <span key={i} style={{ ...CHIP.base, ...CHIP.path }}>{value}</span>)
        : <em>empty</em>}</div>
    </div>
    <div><small>Positions (✓ = used in the path)</small>
      <div style={ROW}>{nums.map((value, i) => {
        const style = i === active ? CHIP.active : used[i] ? CHIP.used : CHIP.free
        return <span key={i} style={{ ...CHIP.base, ...style }} title={`nums[${i}]`}>
          <span>{value}</span>
          <small>{used[i] ? '✓' : '○'} [{i}]</small>
        </span>
      })}</div>
    </div>
  </div>
}

// A list of orderings. Long results are shortened so the picture stays readable.
function Orderings({ results, label }) {
  const shown = results.length > 12 ? results.slice(0, 6) : results
  return <div aria-label={label} style={ROW}>
    {shown.length === 0 ? <em>none recorded</em> : shown.map((perm, i) => <span key={i} style={{ ...CHIP.base, fontWeight: 400 }}>[{perm.join(', ')}]</span>)}
    {shown.length < results.length && <small>… and {results.length - shown.length} more</small>}
  </div>
}

function InputOutput({ run }) {
  const n = run.input.length
  return <>
    <p>{SCENE_TEXT['input-output']}</p>
    <div style={ROW}>{run.input.map((value, i) => <span key={i} style={{ ...CHIP.base, ...CHIP.used }}>{value}</span>)}</div>
    <p>{n} values give {factorial(n)} orderings, and this run records <output>{run.result.length}</output>.</p>
  </>
}

function ExpectedAnswer({ run }) {
  return <>
    <p>{SCENE_TEXT['expected-answer']}</p>
    <Orderings results={run.result} label="Expected orderings" />
  </>
}

function OnePerPosition({ run }) {
  const { nums, frame } = pickFrame(run, f => f.phase === 'choose' && f.path.length === 2, '[4,7,9]')
  return <>
    <p>{SCENE_TEXT['req-one-per-position']}</p>
    <StateBoard nums={nums} path={frame.path} used={frame.used} active={frame.index} />
    <p>Two values are in the path, so the value at position {frame.index} is marked used and cannot be chosen again.</p>
  </>
}

function FullLength({ run }) {
  const { nums, frame } = pickFrame(run, f => f.phase === 'record', '[4,7,9]')
  return <>
    <p>{SCENE_TEXT['req-full-length']}</p>
    <StateBoard nums={nums} path={frame.path} used={frame.used} />
    <p>The path length is <output>{frame.path.length}</output> and the input has <output>{nums.length}</output> values, so this ordering is recorded.</p>
  </>
}

// Small authored inputs, shown with every ordering the search records for them.
function SmallCase({ input, text }) {
  const sample = traceFor(input)
  return <>
    <p>{text}</p>
    <Orderings results={sample.result} label={`Orderings for ${input}`} />
    <p>{sample.result.length} orderings are recorded for this input.</p>
  </>
}

function SixValues() {
  const sample = traceFor('[-10,10,0,3,-7,6]')
  return <>
    <p>{SCENE_TEXT['edge-six-values']}</p>
    <Orderings results={sample.result.slice(0, 3)} label="First orderings for six values" />
    <p>The search records <output>{sample.result.length}</output> orderings for these six values, and the list is never shortened in the recorded result.</p>
  </>
}

// Each chosen value, indented by depth. The first few choices are shown so long runs stay readable.
function DepthChoices({ run }) {
  const picks = run.frames.filter(f => f.phase === 'choose')
  const shown = picks.slice(0, 14)
  return <>
    <p>{SCENE_TEXT['intuition-depth-choices']}</p>
    <ol aria-label="Choices by depth" style={{ paddingLeft: 18 }}>
      {shown.map((frame, i) => <li key={i} style={{ marginLeft: (frame.path.length - 1) * 14 }}>
        value {frame.value} at position {frame.index}, path [{frame.path.join(', ')}]
      </li>)}
    </ol>
    {picks.length > shown.length && <small>{picks.length - shown.length} more choices in this run.</small>}
  </>
}

function SkipUsed({ run }) {
  const { nums, frame } = pickFrame(run, f => f.phase === 'skip', '[4,7,9]')
  return <>
    <p>{SCENE_TEXT['intuition-skip-used']}</p>
    <StateBoard nums={nums} path={frame.path} used={frame.used} active={frame.index} />
    <p>Position {frame.index} is already used, so the loop continues to the next position.</p>
  </>
}

function UndoRestores({ run }) {
  const { nums, frame } = pickFrame(run, f => f.phase === 'unchoose', '[4,7,9]')
  const usedBefore = frame.used.map((u, i) => (i === frame.index ? true : u))
  const pathBefore = [...frame.path, frame.value]
  return <>
    <p>{SCENE_TEXT['intuition-undo-restores']}</p>
    <StateBoard nums={nums} path={pathBefore} used={usedBefore} active={frame.index} />
    <p>After the undo, value {frame.value} leaves the path and position {frame.index} is free again.</p>
    <StateBoard nums={nums} path={frame.path} used={frame.used} active={frame.index} />
  </>
}

function ChosenStrategy({ run }) {
  const chooses = run.frames.filter(f => f.phase === 'choose').length
  const undos = run.frames.filter(f => f.phase === 'unchoose').length
  const skips = run.frames.filter(f => f.phase === 'skip').length
  const records = run.frames.filter(f => f.phase === 'record').length
  return <>
    <p>{SCENE_TEXT['chosen-strategy']}</p>
    <p>This run chose {chooses} values, undid {undos} choices, skipped {skips} used positions, and recorded {records} orderings.</p>
  </>
}

// One implementation step: the pseudocode line the frame highlights, and the state at that frame.
function ImplementationStep({ id, run, beat }) {
  const frame = beat?.frame ?? run.frames.find(f => f.phase === IMPL_PHASE[id])
  if (!frame) return <p>This step does not run for the current input.</p>
  return <>
    <p>{IMPL_TEXT[id]}</p>
    <pre aria-label="Pseudocode line"><code>{`line ${frame.activeLine}: ${code[frame.activeLine - 1]?.trim() ?? ''}`}</code></pre>
    <StateBoard nums={run.input} path={frame.path} used={frame.used} active={frame.index} />
    <p>{frame.message}</p>
    {frame.phase === 'done' && <p>Total recorded: <output>{frame.found}</output>.</p>}
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPL_PHASE[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${IMPL_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (IMPL_PHASE[id]) return <ImplementationStep id={id} run={run} beat={beat} />

  if (id === 'input-output') return <InputOutput run={run} />
  if (id === 'expected-answer') return <ExpectedAnswer run={run} />
  if (id === 'req-one-per-position') return <OnePerPosition run={run} />
  if (id === 'req-full-length') return <FullLength run={run} />
  if (id === 'edge-one-value') return <SmallCase input="[5]" text={SCENE_TEXT['edge-one-value']} />
  if (id === 'edge-negatives-zero') return <SmallCase input="[0,-3,10]" text={SCENE_TEXT['edge-negatives-zero']} />
  if (id === 'edge-six-values') return <SixValues />
  if (id === 'intuition-depth-choices') return <DepthChoices run={run} />
  if (id === 'intuition-skip-used') return <SkipUsed run={run} />
  if (id === 'intuition-undo-restores') return <UndoRestores run={run} />
  if (id === 'chosen-strategy') return <ChosenStrategy run={run} />

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
