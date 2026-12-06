// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Frames come from buildTrace in algorithm.js: each frame carries the nums1/nums2 lists, the
// remaining-count map (freq), the result so far, the current nums2 index and the decision text.
import { buildTrace } from './algorithm'

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-count': frame => frame.phase === 'counting',
  'impl-ready': frame => frame.phase === 'ready',
  'impl-check': frame => frame.phase === 'checking',
  'impl-match': frame => frame.phase === 'match',
  'impl-no-match': frame => frame.phase === 'no_match',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is two lists of whole numbers. The output lists each shared value as many times as both lists contain it. If one list has a value twice and the other has it once, the output keeps it once.',
  'req-multiplicity': 'Repeats matter. A value that appears three times in one list and twice in the other can appear at most twice in the answer. Membership alone would lose this count, so the method must track how many copies are still available.',
  'intuition-count-first': 'Counting one list first gives a fast lookup for the other. Each value of nums1 gets a count of its copies, and nums2 then asks that count whether a copy is still free.',
  'intuition-consume': 'Each time a value is kept, one copy is used up. The count drops by one, so a later repeat in nums2 can only match while copies remain.',
  'edge-no-overlap': 'When the lists share no value, every lookup finds a count of zero. Nothing is kept and the answer is empty.',
  'edge-repeat-limit': 'Here nums1 has 4 twice while nums2 has 4 three times. Only two copies can be kept, so the third copy in nums2 finds the count used up.',
  'chosen-strategy': 'The count map is built once from nums1, then nums2 is scanned once. Each step is a constant-time lookup and update, so the whole run is linear in the total length.',
  'alt-sort-merge': 'Another method sorts both lists and walks them with two pointers. It also keeps repeats up to the smaller count, but sorting costs extra time. The count map avoids sorting when values are small.',
  'alt-nested-scan': 'The direct method compares every pair of values from the two lists and marks used copies. It is correct but repeats work for each value, so long lists become slow.',
}

// Authored edge inputs, written for this scene only and not taken from the problem statement.
const EDGE_EXAMPLES = {
  'edge-no-overlap': { label: 'No shared value', nums1: [1, 5, 7], nums2: [2, 6, 8] },
  'edge-repeat-limit': { label: 'Repeats limited by the smaller count', nums1: [9, 4, 4], nums2: [4, 9, 4, 4] },
}

const TILE = { minWidth: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, fontFamily: 'monospace', fontSize: 13, border: '1px solid var(--border)', padding: '0 6px' }
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const PLAIN = { background: 'var(--surface)', color: 'var(--text)' }

// One list as a row of tiles. Highlighted indices are the ones the current frame is looking at.
function ListRow({ label, values, hot = [], muted = false }) {
  if (!values.length) return <p><em>{label}: empty</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>
    <span style={{ minWidth: 72 }}>{label}</span>
    {values.map((value, index) => <span key={index} style={{ ...TILE, ...(hot.includes(index) ? HOT : PLAIN), opacity: muted ? 0.5 : 1 }}>{value}</span>)}
  </div>
}

// The remaining-count map as one bar per value, sorted by value.
function CountBars({ freq }) {
  if (!freq.length) return <p><em>The count map is empty.</em></p>
  const max = Math.max(1, ...freq.map(entry => entry.count))
  return <div aria-label="Remaining counts" style={{ margin: '8px 0' }}>
    {freq.map(({ value, count }) => <div key={value} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
      <span style={{ width: 40, fontFamily: 'monospace' }}>{value}</span>
      <div style={{ flex: 1, height: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ width: `${(count / max) * 100}%`, height: '100%', background: 'var(--primary)' }} />
      </div>
      <span style={{ width: 80 }}>count: {count}</span>
    </div>)}
  </div>
}

// Shows the current decision: the value, its remaining count, and what it means.
function Comparison({ frame }) {
  if (!frame.compare) return null
  const { left, right, verdict } = frame.compare
  return <p aria-label="Comparison">
    {left.label}: <output>{left.value}</output>, {right.label.toLowerCase()}: <output>{right.value}</output>. {verdict}
  </p>
}

function Result({ values }) {
  return <ListRow label="Result" values={values} hot={values.map((_, i) => i)} />
}

// Frames for one implementation scene, each with its own picture.
function ImplementationSteps({ run, sceneId }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[sceneId])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    <ListRow label="nums1" values={frame.nums1} />
    <ListRow label="nums2" values={frame.nums2} hot={frame.currentIdx >= 0 ? [frame.currentIdx] : []} />
    <CountBars freq={frame.freq} />
    <Comparison frame={frame} />
    <Result values={frame.result} />
  </li>)}</ol>
}

// Pictures the outcome of the current input: both lists and the kept values.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <ListRow label="nums1" values={run.input.nums1} />
    <ListRow label="nums2" values={run.input.nums2} />
    <p>Result for the current input: <output>{run.result.length ? `[${run.result.join(', ')}]` : 'empty list'}</output></p>
    {last && <p>{last.message}</p>}
  </>
}

// Runs an authored edge example through the same trace and shows its final frame.
function EdgeExample({ sceneId }) {
  const example = EDGE_EXAMPLES[sceneId]
  if (!example) return null
  const sample = buildTrace({ nums1: example.nums1, nums2: example.nums2 })
  const decisive = sample.frames.filter(frame => frame.phase === 'checking')
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <ListRow label="nums1" values={example.nums1} />
    <ListRow label="nums2" values={example.nums2} />
    {decisive.map((frame, index) => <div key={index}>
      <ListRow label="nums2" values={example.nums2} hot={[frame.currentIdx]} />
      <CountBars freq={frame.freq} />
      <Comparison frame={frame} />
    </div>)}
    <p>Result for this example: <output>{sample.result.length ? `[${sample.result.join(', ')}]` : 'empty list'}</output></p>
  </section>
}

// Steps for one scene. Implementation scenes get one step per matching frame of the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationSteps run={run} sceneId={id} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-multiplicity') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ListRow label="nums1" values={[3, 3, 3]} />
    <ListRow label="nums2" values={[3, 3]} />
    <p>The answer keeps <output>[3, 3]</output>: two copies, the smaller count.</p>
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
