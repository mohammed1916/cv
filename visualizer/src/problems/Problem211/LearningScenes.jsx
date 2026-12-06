// Scenes for the guided story. Every picture is drawn from the same trace frames the walkthrough uses.
import { buildTrace, parseInput, phases } from './algorithm.js'

// Scene ids the guided story can request. The shared story wiring decides which of these appear in storyGuide.
export const SCENE_IDS = [
  'input-output', 'expected-answer',
  'req-shared-prefix', 'req-dot-wildcard',
  'impl-start', 'impl-walk', 'impl-mark', 'impl-search', 'impl-leaf', 'impl-wildcard', 'impl-fixed', 'impl-done',
  'edge-prefix-only', 'edge-dot-empty-trie', 'edge-short-word',
]

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-prefix-only', label: 'Search only a prefix', input: 'add apple; search app' },
  { sceneId: 'edge-dot-empty-trie', label: 'Wildcard with no words', input: 'search .' },
  { sceneId: 'edge-short-word', label: 'Single-letter word', input: 'add a; search .; search ab' },
]

const EDGE_INPUTS = Object.fromEntries(edgeExamples.map(example => [example.sceneId, example.input]))

// Frames that match one kind of decision in the code.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-walk': frame => ['walk', 'create', 'step'].includes(frame.phase),
  'impl-mark': frame => frame.phase === 'mark',
  'impl-search': frame => ['search', 'enter'].includes(frame.phase),
  'impl-leaf': frame => frame.phase === 'leaf',
  'impl-wildcard': frame => ['wildcard', 'try', 'found'].includes(frame.phase),
  'impl-fixed': frame => ['match', 'miss'].includes(frame.phase),
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'addWord begins at the root, the empty node shared by every stored word.',
  'impl-walk': 'For each letter, check whether the current node already has a child for it. If it does not, create one; either way, move down to that child.',
  'impl-mark': 'After the last letter, the node reached is marked as a word end. The mark is what separates a stored word from a mere prefix.',
  'impl-search': 'search starts dfs at pattern index 0 and the root. Each dfs call consumes one pattern letter and moves one level down the trie.',
  'impl-leaf': 'When every pattern letter has been consumed, the answer is whether the current node is a word end.',
  'impl-wildcard': 'A "." tries every child of the current node. The loop stops at the first child whose recursive call returns true.',
  'impl-fixed': 'A fixed letter follows only its own child. If that child is missing, the branch returns false.',
  'impl-done': 'The search returns the answer of dfs(0, root), which is the value shown for this operation.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of operations. "add word" stores a lowercase word. "search pattern" asks whether a stored word matches, where "." matches any single letter. The output is one true or false per search.',
  'expected-answer': 'A search answers true only when some stored word has the same length as the pattern and matches it letter by letter, with "." matching anything. The answers below are the ones this run produced.',
  'req-shared-prefix': 'Words that start the same way share nodes in the trie. The tree below is built from cat, car and cart: the path c, a is stored once, and the branches t and r split from it.',
  'req-dot-wildcard': 'A search with "." must check every branch at that position, because any letter can fill it. The tree below shows the three branches that c.t can reach from node c.',
  'edge-prefix-only': 'app is a prefix of apple, but it was never added as a word. The search reaches the node for p, but that node is not marked as a word end, so the answer is false.',
  'edge-dot-empty-trie': 'With no words stored, the trie has only the root and no children. The "." has nothing to try, so the loop ends at once and the answer is false.',
  'edge-short-word': 'a is stored as a one-letter word. The "." matches it, so the first search is true. The second search asks for two letters, which no stored word has, so it is false.',
}

// The wildcard and fixed-letter branches need a tree the reader can see.
function TrieTree({ nodes, frame }) {
  const renderNode = id => {
    const node = nodes[id]
    const children = Object.keys(node.children).sort().map(char => node.children[char])
    return <li key={id} style={{ listStyle: 'none' }}>
      {id !== 0 && <Node node={node} frame={frame} />}
      {children.length > 0 && <ul style={{ margin: '4px 0 0 18px', padding: 0, borderLeft: '1px dashed var(--border)', paddingLeft: 8 }}>
        {children.map(childId => renderNode(childId))}
      </ul>}
    </li>
  }
  return <ul aria-label="Trie" style={{ margin: 0, padding: 0 }}>{renderNode(0)}</ul>
}

function Node({ node, frame }) {
  const onPath = frame.path?.includes(node.id)
  const current = frame.nodeId === node.id
  const created = frame.created === node.id
  return <span style={{
    display: 'inline-flex', gap: 4, alignItems: 'baseline', fontFamily: 'monospace', padding: '2px 8px', borderRadius: 6,
    border: created ? '2px dashed var(--primary)' : current ? '2px solid var(--primary)' : '1px solid var(--border)',
    background: onPath ? 'var(--primary)' : 'var(--surface)', color: onPath ? 'var(--on-primary, #fff)' : 'var(--text)',
    fontWeight: current ? 700 : 400,
  }}>
    {node.char}
    <small>#{node.id}</small>
    {node.isWord && <small>(word end)</small>}
  </span>
}

// Summarises a frame in words: the operation, the pattern position and the decision made.
function FrameCaption({ frame }) {
  const parts = []
  if (frame.word) parts.push(`${frame.op} "${frame.word}"`)
  if (typeof frame.idx === 'number') parts.push(`index ${frame.idx}`)
  if (frame.nodeId !== null && frame.nodeId !== undefined) parts.push(`node ${frame.nodeId}`)
  return <p style={{ fontSize: 12, opacity: 0.8, margin: '4px 0' }}>{parts.join(' · ')}</p>
}

function FrameList({ frames }) {
  if (!frames.length) return <p><em>This step does not run for the current input.</em></p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <FrameCaption frame={frame} />
    <TrieTree nodes={frame.nodes} frame={frame} />
    {frame.compare && <p><strong>{frame.compare.left.label}</strong> {frame.compare.left.value} {frame.compare.op} <strong>{frame.compare.right.label}</strong> {frame.compare.right.value}. {frame.compare.verdict}</p>}
  </li>)}</ol>
}

function Answers({ run }) {
  return <output aria-label="Answers">{`Answers: ${run.result.length ? run.result.join(', ') : 'no searches in this run'}`}</output>
}

function finalFrame(input) {
  const trace = buildTrace(parseInput(input))
  return trace.frames[trace.frames.length - 1]
}

// Framework entry point: returns the beats of one scene. Beats are drawn from the frames, not written by hand.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  const filter = IMPLEMENTATION_FILTERS[id]
  if (filter) {
    if (!run) return []
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[id]} ${frame.message}`, frame }))
  }
  if (EDGE_INPUTS[id]) {
    const trace = buildTrace(parseInput(EDGE_INPUTS[id]))
    return trace.frames.filter(frame => frame.phase === 'leaf' || frame.phase === 'done' || frame.phase === 'mark' || frame.phase === 'miss')
      .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Renders one scene. Trace-backed scenes read run.frames; edge scenes build their own small trace.
export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run ? run.frames.filter(IMPLEMENTATION_FILTERS[id]) : []
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameList frames={frames} />
    </>
  }

  if (EDGE_INPUTS[id]) {
    const frame = finalFrame(EDGE_INPUTS[id])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <output aria-label="Edge input">{`Operations: ${EDGE_INPUTS[id]}`}</output>
      <FrameList frames={[frame]} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <ul>{run.input.map((operation, index) => <li key={index}>{`${operation.op} ${operation.word}`}</li>)}</ul>}
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <Answers run={run} />}
  </>

  if (id === 'req-shared-prefix') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList frames={[finalFrame('add cat; add car; add cart')]} />
  </>

  if (id === 'req-dot-wildcard') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList frames={[finalFrame('add cat; add cot; add cut; search c.t')]} />
  </>

  return <p>{phases.find(phase => phase.id === id)?.description ?? 'This step does not run for the current input.'}</p>
}
