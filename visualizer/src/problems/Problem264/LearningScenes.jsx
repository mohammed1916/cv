// Guided-learning scenes for Problem 264. Every picture is drawn from the same run the walkthrough uses,
// so the three pointers, the candidates and the sequence on screen match the pseudocode line being read.
import { buildTrace, parseInput } from './algorithm.js'

export const learningScenes = [
  { id: 'input-output', title: 'Input and answer' },
  { id: 'req-ugly-numbers', title: 'What counts as ugly' },
  { id: 'intuition-three-streams', title: 'Three sorted streams' },
  { id: 'impl-seed', title: 'Seed the sequence' },
  { id: 'impl-pick', title: 'Pick the smallest candidate' },
  { id: 'impl-append', title: 'Append and check the length' },
  { id: 'impl-advance', title: 'Advance matching pointers' },
  { id: 'impl-done', title: 'Return the last term' },
  { id: 'edge-first-term', title: 'The first term' },
  { id: 'edge-shared-product', title: 'One product, two factors' },
  { id: 'edge-larger-n', title: 'A larger position' },
  { id: 'alt-divide-check', title: 'Test each integer instead' },
  { id: 'chosen-strategy', title: 'Why three pointers' },
]

const FACTORS = [2, 3, 5]
const SAMPLE_INPUT = '12'

const IMPLEMENTATION_FILTERS = {
  'impl-seed': frame => frame.phase === 'init',
  'impl-pick': frame => frame.phase === 'pick',
  'impl-append': frame => frame.phase === 'append',
  'impl-advance': frame => frame.phase === 'advance',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-seed': 'Start the sequence as [1] and put every pointer at index 0.',
  'impl-pick': 'Each factor offers its next multiple, and the smallest of those candidates is taken.',
  'impl-append': 'The chosen value is appended, and the loop compares the length with n.',
  'impl-advance': 'Every factor whose candidate equals the chosen value moves its pointer forward, so the same product is not used twice.',
  'impl-done': 'The loop has built n terms, so the last element is the answer.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a position n, and the output is the nth positive integer whose only prime factors are 2, 3 and 5. The count starts at 1, so the first term is 1. The walkthrough builds the sequence until it holds n terms.',
  'req-ugly-numbers': 'A number is ugly when dividing out every factor of 2, 3 and 5 leaves exactly 1. The first ugly numbers are 1, 2, 3, 4, 5, 6, 8 and 9. Any number with another prime factor, such as 7, is skipped.',
  'intuition-three-streams': 'Multiplying the sequence by 2, by 3 and by 5 gives three lists that each grow in order. The next ugly number is always the smallest front item among these lists. The pointers mark the first item of each list that has not been offered yet.',
  'impl-seed': IMPLEMENTATION_TEXT['impl-seed'] + ' Each pointer starts at the 1 at the front of the sequence.',
  'impl-pick': IMPLEMENTATION_TEXT['impl-pick'] + ' The candidates come from the current pointers, not from the whole sequence.',
  'impl-append': IMPLEMENTATION_TEXT['impl-append'] + ' The sequence grows by one term on each pass.',
  'impl-advance': IMPLEMENTATION_TEXT['impl-advance'] + ' Only the pointers whose candidate matched move.',
  'impl-done': IMPLEMENTATION_TEXT['impl-done'] + ' Nothing else is computed after the loop stops.',
  'edge-first-term': 'When n is 1, the loop never runs because the sequence already holds one term. The answer is the starting 1, and the code does not need any candidate.',
  'edge-shared-product': 'A product such as 6 can come from 2 times 3 and also from 3 times 2. Both candidates equal the chosen value, so both pointers advance together. If only one advanced, the same value would be appended again later.',
  'edge-larger-n': 'For a larger position the sequence grows much longer, but each pass still does three comparisons. The final term is the last value appended when the length reaches n. The sequence does not need to be sorted again.',
  'alt-divide-check': 'A slower method tests each integer by dividing out 2, 3 and 5 and checking whether 1 remains. It is correct, but most integers must be tested before the nth ugly number is found. The pointer method only ever builds ugly numbers.',
  'chosen-strategy': 'The three pointers hold everything the next step needs, so each new term costs a fixed number of comparisons. The method runs in O(n) time, and it stores the sequence once in O(n) space. Each factor pointer only moves forward.',
}

function strip(value) {
  let rest = value
  for (const factor of FACTORS) while (rest % factor === 0) rest /= factor
  return rest
}

function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { frames: run.frames, frame: own }
  const sample = buildTrace(parseInput(SAMPLE_INPUT))
  return { frames: sample.frames, frame: sample.frames.find(test) }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// The sequence so far. The newest term is highlighted, and the answer is highlighted once the run is done.
function Sequence({ values, finished }) {
  return <div aria-label="Ugly sequence" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', fontFamily: 'monospace', maxHeight: 160, overflow: 'auto' }}>
    {values.map((value, index) => {
      const last = index === values.length - 1
      const answer = finished && last
      return <span key={index} style={{
        padding: '3px 6px', borderRadius: 6, border: '1px solid var(--border)',
        background: answer ? '#bbf7d0' : last ? 'var(--primary)' : 'var(--surface)',
        color: last && !answer ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: last ? 700 : 400,
      }}>{value}</span>
    })}
  </div>
}

// One row per factor: its pointer, the value that pointer reads, and the candidate it produced.
function PointerTable({ frame }) {
  const candidates = frame.candidates
  return <table aria-label="Pointers and candidates" style={{ borderCollapse: 'collapse', fontSize: 12 }}>
    <thead><tr><th>factor</th><th>pointer</th><th>reads</th><th>candidate</th><th></th></tr></thead>
    <tbody>
      {FACTORS.map((factor, k) => {
        const picked = frame.chosen != null && candidates && candidates[k] === frame.chosen
        const moved = frame.matched?.includes(factor)
        return <tr key={factor} style={{ background: moved || picked ? 'var(--surface-alt, #fef3c7)' : undefined, fontWeight: moved || picked ? 700 : 400 }}>
          <td>×{factor}</td>
          <td>{frame.pointers[k]}</td>
          <td>{frame.ugly[frame.pointers[k]] ?? '-'}</td>
          <td>{candidates ? candidates[k] : '-'}</td>
          <td>{moved ? 'moved' : picked ? 'chosen' : ''}</td>
        </tr>
      })}
    </tbody>
  </table>
}

// Each factor's sorted stream. Items before its pointer were already offered, the pointer item is next.
function ThreeStreams({ frame }) {
  const shown = frame.ugly.slice(0, 7)
  return <div aria-label="Three streams" style={{ display: 'grid', gap: 4 }}>
    {FACTORS.map((factor, k) => <div key={factor} style={{ display: 'flex', gap: 4, alignItems: 'center', fontFamily: 'monospace' }}>
      <span style={{ width: 36 }}>×{factor}</span>
      {shown.map((base, j) => {
        const next = j === frame.pointers[k]
        const used = j < frame.pointers[k]
        return <span key={j} style={{
          padding: '3px 6px', borderRadius: 6, border: '1px solid var(--border)',
          background: next ? 'var(--primary)' : 'var(--surface)',
          color: next ? 'var(--on-primary, #fff)' : 'var(--text)',
          opacity: used ? 0.45 : 1, fontWeight: next ? 700 : 400,
        }}>{factor * base}</span>
      })}
    </div>)}
    <small>Highlighted item is the front of each stream. Faded items were already offered.</small>
  </div>
}

// Pointer and candidate values for the first run frame that has more than one ugly number, so the streams have items.
function StreamsExample({ run }) {
  const { frame } = pickFrame(run, f => f.phase === 'pick' && f.ugly.length >= 5)
  return <ThreeStreams frame={frame} />
}

function Outcome({ run }) {
  const finished = run.frames.at(-1)
  return <>
    <Sequence values={finished.ugly} finished />
    <p>Answer for n = {run.input}: <output>{run.result}</output></p>
  </>
}

function FrameView({ frame, id }) {
  if (id === 'impl-seed') return <>
    <Sequence values={frame.ugly} />
    <PointerTable frame={frame} />
  </>
  if (id === 'impl-pick') return <>
    <Sequence values={frame.ugly} />
    <PointerTable frame={frame} />
    <p>Smallest candidate: <output>{frame.chosen}</output></p>
  </>
  if (id === 'impl-append') return <>
    <Sequence values={frame.ugly} />
    <p>Length {frame.compare.left.value} against target {frame.compare.right.value}: <output>{frame.compare.op}</output></p>
  </>
  if (id === 'impl-advance') return <>
    <Sequence values={frame.ugly} />
    <PointerTable frame={frame} />
  </>
  return <>
    <Sequence values={frame.ugly} finished />
    <p>Answer: <output>{frame.output}</output></p>
  </>
}

// Advances in the sample run whose chosen value was produced by more than one factor.
function SharedProduct() {
  const sample = buildTrace(parseInput('7'))
  const advances = sample.frames.filter(f => f.phase === 'advance')
  const values = [...new Set(advances.map(f => f.chosen))]
  const shared = values.find(value => advances.filter(f => f.chosen === value).length > 1)
  const steps = advances.filter(f => f.chosen === shared)
  return <>
    <p>In this sample run the chosen value {shared} is offered by two factors, so two pointers advance:</p>
    <ol>{steps.map((frame, index) => <li key={index}>{frame.message}</li>)}</ol>
  </>
}

function FirstTerm() {
  const sample = buildTrace(parseInput('1'))
  const last = sample.frames.at(-1)
  return <>
    <Sequence values={last.ugly} finished />
    <p>Answer for n = 1: <output>{sample.result}</output></p>
  </>
}

function DivideCheck() {
  const numbers = [14, 45, 49]
  return <table aria-label="Divide-out check" style={{ borderCollapse: 'collapse', fontSize: 12 }}>
    <thead><tr><th>number</th><th>after removing 2, 3 and 5</th><th>ugly?</th></tr></thead>
    <tbody>{numbers.map(value => {
      const rest = strip(value)
      return <tr key={value}><td>{value}</td><td>{rest}</td><td>{rest === 1 ? 'yes' : 'no'}</td></tr>
    })}</tbody>
  </table>
}

function Factors() {
  const sample = buildTrace(parseInput('8'))
  const last = sample.frames.at(-1)
  return <>
    <p>The first ugly numbers, from the sample run:</p>
    <Sequence values={last.ugly} finished={false} />
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    if (beat?.frame) return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameView frame={beat.frame} id={id} />
    </>
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}><FrameView frame={frame} id={id} /></li>)}</ol>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-ugly-numbers') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Factors />
  </>

  if (id === 'intuition-three-streams') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StreamsExample run={run} />
  </>

  if (id === 'edge-first-term') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstTerm />
  </>

  if (id === 'edge-shared-product') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SharedProduct />
  </>

  if (id === 'edge-larger-n') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>This run has <output>{run.frames.length}</output> frames for n = {run.input}, and the answer is <output>{run.result}</output>.</p>
  </>

  if (id === 'alt-divide-check') return <>
    <p>{SCENE_TEXT[id]}</p>
    <DivideCheck />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
