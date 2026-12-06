// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const traceFor = input => buildTrace(parseInput(input))

// Authored sample inputs for edge scenes. They are our own small examples, not statement examples.
const EDGE_INPUTS = {
  'edge-single-person': '[[3,0]]',
  'edge-equal-heights': '[[5,2],[5,0],[5,1]]',
  'edge-shorter-front': '[[7,0],[4,0],[5,0]]',
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of people, each written as [height, k]. The output is one queue of the same people, listed front to back, where each person has exactly k people in front of them who are at least as tall.',
  'expected-answer': 'The answer is the queue in front-to-back order. Each person\'s k counts only the taller-or-equal people in front of them, so shorter people placed later never change an earlier person\'s count.',
  'req-tallest-first': 'Sort the people from tallest to shortest. Among equal heights, the smaller k comes first. This order means each person is placed after everyone who is at least as tall.',
  'req-k-means-front': 'The number k says how many taller-or-equal people must stand in front. Because the placed people are all at least as tall, putting this person at index k gives exactly k of them in front.',
  'intuition-taller-only': 'Every person already placed is at least as tall as the current person, so each one counts toward k if it stands in front. Shorter people are not placed yet, so they cannot disturb this count.',
  'impl-start': 'Start with an empty queue and the sorted order. Nobody is placed yet, so the first real decision comes from the tallest person.',
  'impl-pick': 'Take the next person from the sorted order. The people still waiting are the shorter ones after this person in the order.',
  'impl-check': 'Before inserting, compare k with how many people are already placed. If k is larger, there are not enough taller people to stand in front.',
  'impl-insert': 'Insert the person at index k. The people before index k are the k taller-or-equal people this person needs, and the rest move back by one.',
  'impl-fail': 'If k is larger than the number placed, no queue can satisfy the counts. The method stops and reports that no queue fits. This case cannot be drawn as a run because the build stops before a queue exists.',
  'impl-done': 'Every person is placed, so the queue is complete. Reading it front to back gives the answer.',
  'edge-single-person': 'With one person, k must be 0, and that person stands alone at index 0. The insertion still runs once and the queue is that person.',
  'edge-equal-heights': 'People with the same height are sorted by smaller k first. Their k values then decide their positions, so the three people end in order of k.',
  'edge-shorter-front': 'A shorter person can be placed in front of a taller one. The taller person is pushed back, but their k still counts only the taller-or-equal people in front of them, which is none here.',
  'edge-impossible': 'Here the person with height 2 needs one taller-or-equal person in front, but the person with height 1 comes after them in the order, so nobody is placed yet. No queue can satisfy these counts. The method reports this instead of returning a queue.',
  'alt-brute-force': 'Try every possible order of the people and keep the first one where every k is correct. This is correct, but the number of orders grows as n factorial, so it is only practical for very small groups.',
  'chosen-strategy': 'The chosen method sorts once and then inserts each person at index k. The sort takes O(n log n) time and each insertion can shift up to n people, so the whole method takes O(n squared) time and O(n) space.',
}

// Shows one person as a small card. The tone says whether they are waiting, placed, current or newly inserted.
function Card({ h, k, tone = 'placed' }) {
  const styles = {
    placed: { background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' },
    waiting: { background: 'var(--surface)', border: '1px dashed var(--border)', color: 'var(--text)', opacity: 0.7 },
    current: { background: 'var(--primary)', border: '1px solid var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
    fresh: { background: 'var(--primary)', border: '2px solid var(--text)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  }
  return <span style={{ display: 'inline-block', padding: '4px 8px', borderRadius: 6, fontFamily: 'monospace', whiteSpace: 'nowrap', ...styles[tone] }}>
    h {h}, k {k}
  </span>
}

// A row of cards with an optional dashed slot before index slotAt, and an optional highlighted card at newAt.
function QueueRow({ label, queue, slotAt = null, newAt = null }) {
  if (!queue.length && slotAt === null) return <p><em>empty queue</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    {queue.map(([h, k], i) => <span key={i} style={{ display: 'contents' }}>
      {slotAt === i && <span style={{ padding: '4px 8px', border: '1px dashed var(--primary)', borderRadius: 4, fontFamily: 'monospace' }}>slot {slotAt}</span>}
      <Card h={h} k={k} tone={newAt === i ? 'fresh' : 'placed'} />
    </span>)}
    {slotAt !== null && slotAt >= queue.length && <span style={{ padding: '4px 8px', border: '1px dashed var(--primary)', borderRadius: 4, fontFamily: 'monospace' }}>slot {slotAt}</span>}
  </div>
}

// The sorted order with its positions, so the tallest-first rule is visible.
function SortedOrder({ order }) {
  return <ol aria-label="Sorted order">{order.map(([h, k], i) => <li key={i}><Card h={h} k={k} tone="waiting" /></li>)}</ol>
}

// Each placed person is compared with the one being placed. All of them must be at least as tall.
function TallerOnly({ frame }) {
  return <>
    <QueueRow label="Placed people" queue={frame.queue} />
    <ul>{frame.queue.map(([h], i) => <li key={i}>placed person with height {h} is {h >= frame.person[0] ? 'at least as tall' : 'shorter'} than the current height {frame.person[0]}</li>)}</ul>
  </>
}

// The count comparison used by the code: k against the number of people already placed.
function Check({ frame }) {
  const c = frame.compare
  return <p>k = <output>{c.left.value}</output> against placed so far = <output>{c.right.value}</output>: {c.left.value} {c.op} {c.right.value}. {c.verdict}</p>
}

// The queue before and after one insertion. The newly placed person is highlighted.
function Insert({ frame }) {
  const k = frame.insertAt
  const before = [...frame.queue.slice(0, k), ...frame.queue.slice(k + 1)]
  return <>
    <QueueRow label="Queue before insert" queue={before} slotAt={k} />
    <QueueRow label="Queue after insert" queue={frame.queue} newAt={k} />
  </>
}

// Shows every frame of one phase, in run order, using the frame's own message.
function FrameList({ run, phase, narrate }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {narrate(frame)}
  </li>)}</ol>
}

// Edge examples use a fixed small input that is traced on demand.
function EdgeExample({ scene }) {
  const input = EDGE_INPUTS[scene.id]
  if (!input) return null
  const sample = traceFor(input)
  return <section aria-label="Edge example">
    <QueueRow label="Input people" queue={JSON.parse(input)} />
    <QueueRow label="Result queue" queue={sample.result} />
    <p>Result for this example: <output>{JSON.stringify(sample.result)}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'impl-pick') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} phase="pick" narrate={frame => <>
      <QueueRow label="Queue before this person" queue={frame.queue} slotAt={frame.insertAt} />
      <p>Waiting: {frame.order.length - frame.index - 1} people after this one in the sorted order.</p>
    </>} />
  </>

  if (id === 'impl-start') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SortedOrder order={run.frames[0].order} />
    <QueueRow label="Empty queue" queue={[]} />
  </>

  if (id === 'impl-check') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} phase="insert" narrate={frame => <Check frame={frame} />} />
  </>

  if (id === 'impl-insert') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} phase="insert" narrate={frame => <Insert frame={frame} />} />
  </>

  if (id === 'impl-done') return <>
    <p>{SCENE_TEXT[id]}</p>
    <QueueRow label="Final queue" queue={run.result} />
  </>

  if (id === 'impl-fail') return <p>{SCENE_TEXT[id]}</p>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <QueueRow label="Input people" queue={run.input} />
    <QueueRow label="Result queue" queue={run.result} />
  </>

  if (id === 'req-tallest-first') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SortedOrder order={run.frames[0].order} />
  </>

  if (id === 'req-k-means-front') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} phase="pick" narrate={frame => <p>k = {frame.insertAt}: index {frame.insertAt} has exactly {frame.insertAt} people in front of it.</p>} />
  </>

  if (id === 'intuition-taller-only') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} phase="pick" narrate={frame => <TallerOnly frame={frame} />} />
  </>

  if (id === 'edge-impossible') return <p>{SCENE_TEXT[id]}</p>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'alt-brute-force') {
    const n = run.input.length
    let orders = 1
    for (let i = 2; i <= n; i++) orders *= i
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>With {n} people there are <output>{orders}</output> possible orders to try.</p>
    </>
  }

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <QueueRow label="Final queue" queue={run.result} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Narration for each scene. Frame-driven scenes return one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const phaseOf = { 'impl-start': 'init', 'impl-pick': 'pick', 'impl-check': 'insert', 'impl-insert': 'insert', 'impl-done': 'done' }[scene.id]
  if (phaseOf) {
    const frames = run.frames.filter(frame => frame.phase === phaseOf)
    return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  if (scene.id.startsWith('edge-') && EDGE_INPUTS[scene.id]) {
    const sample = traceFor(EDGE_INPUTS[scene.id])
    return [{ title: scene.title, narration: `${text} Result: ${JSON.stringify(sample.result)}.`, frame: null }]
  }
  return text ? [{ title: scene.title, narration: text }] : []
}
