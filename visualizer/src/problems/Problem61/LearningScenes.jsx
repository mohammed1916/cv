// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-short', label: 'One node', input: '{"list":[9],"k":3}' },
  { sceneId: 'edge-k-zero', label: 'Rotation by zero', input: '{"list":[1,2,3,4],"k":0}' },
  { sceneId: 'edge-k-multiple', label: 'k is a multiple of n', input: '{"list":[5,6,7],"k":6}' },
  { sceneId: 'edge-k-large', label: 'k larger than n', input: '{"list":[1,2,3,4,5],"k":7}' },
]

const EDGE_INPUT = Object.fromEntries(edgeExamples.map(item => [item.sceneId, item.input]))

// Implementation scenes show the trace frames that match one part of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-measure': frame => frame.phase === 'measure',
  'impl-close': frame => frame.phase === 'form_ring',
  'impl-locate': frame => frame.phase === 'locate',
  'impl-cut': frame => frame.phase === 'break_ring',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Line 2 checks the list. With no node or one node there is no link to move, so the list is returned at once.',
  'impl-measure': 'Lines 3 to 5 walk from the head to the last node while counting. The walk is needed because k can only be reduced once the length n is known.',
  'impl-close': 'Line 6 links the old tail back to the head. From here on the list is a ring, so rotating means choosing a different starting node.',
  'impl-locate': 'Lines 7 to 11 reduce k with k mod n, then take n - k - 1 steps from the head to find the new tail.',
  'impl-cut': 'Lines 12 and 13 take the node after the new tail as the new head, then cut the link behind the new tail so the ring opens again.',
  'impl-done': 'Line 14 returns the new head. Reading from it gives the rotated list.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of integers and a non-negative number k. The output is the same values in the same order, moved so that the last k values come first. Only the links change; the values are not altered.',
  'expected-answer': 'For a list of n values, rotating right by k means the final k values move to the front. Rotating by n leaves the list as it was, so the answer depends only on k mod n.',
  'req-rotate-right': 'A right rotation by one moves the last value to the front. Repeating it k times gives the answer, but k can be very large, so the code does not repeat the step k times.',
  'req-length-first': 'The length must be known before k can be reduced. A list has no index access, so one walk counts the nodes and also finds the last node that will be linked to the head.',
  'edge-short': 'With one node there is nothing to reorder. The code returns the list at once, which avoids linking a node to itself.',
  'edge-k-zero': 'When k is zero, k mod n is zero, so the new tail is the last node and the list comes back unchanged. The same formula handles this case without a special branch.',
  'edge-k-multiple': 'Here k = 6 and n = 3, so k mod n is zero. Rotating by a full cycle changes nothing, and the code arrives at the original order.',
  'edge-k-large': 'Here k = 7 and n = 5, so k mod n = 2. Only the last two values move to the front, which gives the same result as rotating by 7 one step at a time.',
  'intuition-ring': 'Closing the list into a ring makes every rotation a choice of a starting point. The values stay where they are, and only the place where the ring is opened changes.',
  'intuition-cut': 'The new tail is the node before the new head in the original order. Cutting the link after that node splits the ring into the rotated list.',
  'alt-shift-copy': 'A second method copies the last k values into a new array and then copies the rest after them. It is easy to check, but it uses O(n) extra space. The pointer method changes only links and uses O(1) space.',
  'chosen-strategy': 'The chosen method measures the list, closes the ring, reduces k, walks to the new tail, and cuts the ring. It makes a constant number of passes over the list, so it takes O(n) time and O(1) space.',
}

// Pulls the frames for a scene out of the run. Edge scenes use their own authored input instead of the learner's input.
function stepsFor(scene, run) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
      run,
    }))
  }
  if (EDGE_INPUT[scene.id]) {
    const sample = buildTrace(parseInput(EDGE_INPUT[scene.id]))
    const last = sample.frames[sample.frames.length - 1]
    return [{ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${last.message}`, frame: last, run: sample }]
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text, frame: null, run }] : []
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return stepsFor(scene, run)
}

const NODE_STYLE = {
  base: { minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The list drawn as boxes in link order. The last box shows where its link goes.
function ListStrip({ label, nodes, highlightedIds = [], ring }) {
  if (!nodes?.length) return <p><em>head → null</em></p>
  const hot = new Set(highlightedIds)
  const byId = new Map(nodes.map(node => [node.id, node]))
  const lastLink = ring === 'closed' ? 'links back to the head' : 'ends with null'
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    {nodes.map((node, index) => {
      const next = node.nextId == null ? null : byId.get(node.nextId)
      const isLast = index === nodes.length - 1
      return <span key={node.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <span style={{ ...NODE_STYLE.base, ...(hot.has(node.id) ? NODE_STYLE.hot : null) }}>
          <span>{node.val}</span>
          <small style={{ display: 'block', fontSize: '0.7em' }}>{node.id}</small>
        </span>
        {!isLast && <span aria-hidden="true">→</span>}
        {isLast && <small>{next ? lastLink : 'null'}</small>}
      </span>
    })}
  </div>
}

function Metrics({ run, frame }) {
  const items = [
    ['k', run.input.k],
    ['n', frame.n],
    ['k mod n', frame.effectiveK ?? '?'],
    ['steps to new tail', frame.steps ?? '?'],
  ]
  return <dl style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '8px 0' }}>
    {items.map(([name, value]) => <div key={name}><dt><small>{name}</small></dt><dd style={{ margin: 0 }}><strong>{value}</strong></dd></div>)}
  </dl>
}

// Draws one step: the list in its current state, the metrics, and the result once it exists.
function ListScene({ beat, run }) {
  const source = beat?.run ?? run
  const frame = beat?.frame
  if (!frame) return <p>{source.result ? `Result values: [${source.result.join(', ')}]` : 'No step is shown for this scene.'}</p>
  return <div>
    <Metrics run={source} frame={frame} />
    <ListStrip label="Linked list" nodes={frame.nodes} highlightedIds={frame.highlightedIds} ring={frame.ring} />
    {frame.result && <p role="status"><strong>Result values: [{frame.result.join(', ')}]</strong></p>}
  </div>
}

// The whole rotation for one input: the original list next to the rotated list.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <ListStrip label="Original list" nodes={run.frames[0]?.nodes} ring="linear" />
    <p>Result for the current input: <output>[{run.result.join(', ')}]</output></p>
    {last && <p>{last.message}</p>}
  </>
}

// The ring after the walk: the new tail and new head are marked on the closed list.
function RingCut({ beat, run }) {
  const frame = beat?.frame
  if (!frame || frame.newTail < 0) return <Outcome run={run} />
  const source = beat?.run ?? run
  return <div>
    <Metrics run={source} frame={frame} />
    <ListStrip label="Ring state" nodes={frame.nodes} highlightedIds={frame.highlightedIds} ring={frame.ring} />
    <p>New tail is node {frame.newTail}, and the new head is node {frame.newHead}.</p>
  </div>
}

// Scene component. The workflow passes the scene, the run and the current beat.
export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ListScene beat={beat ?? { frame: frames[0], run }} run={run} />
  }
  if (EDGE_INPUT[id]) {
    const sample = buildTrace(parseInput(EDGE_INPUT[id]))
    return <div>
      <p><strong>{edgeExamples.find(item => item.sceneId === id).label}</strong></p>
      <ListScene beat={{ frame: sample.frames[sample.frames.length - 1], run: sample }} run={sample} />
    </div>
  }
  if (id === 'intuition-cut') return <RingCut beat={beat ?? { frame: run.frames.find(f => f.phase === 'break_ring'), run }} run={run} />
  if (id === 'intuition-ring') {
    const closed = run.frames.find(f => f.phase === 'form_ring')
    return closed ? <ListScene beat={{ frame: closed, run }} run={run} /> : <Outcome run={run} />
  }
  return <Outcome run={run} />
}
