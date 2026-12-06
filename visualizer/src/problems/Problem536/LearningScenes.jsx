// Guided scenes for Construct Binary Tree from String. Each picture is drawn from one trace frame, so the
// string position, the stack of open nodes, the pending flag and the highlighted pseudocode line all match.
import { code } from './algorithm.js'

// Scene ids map to the trace frames for one kind of step.
const FRAME_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-open': frame => frame.phase === 'open',
  'impl-close': frame => frame.phase === 'pop',
  'impl-read': frame => frame.phase === 'number',
  'impl-done': frame => frame.phase === 'done',
}

const FRAME_TEXT = {
  'impl-start': 'Nothing has been read yet. The stack is empty and no root exists, so the first value read will become the root.',
  'impl-open': 'A "(" never creates a node by itself. It selects the next child slot of the node on top of the stack, so the following value or ")" fills that slot.',
  'impl-close': 'A ")" either closes a group that never received a value, or it finishes the node on top, which is then removed from the stack.',
  'impl-read': 'A value becomes a node. It is attached to the slot chosen by the most recent "(", then pushed so that its own groups can be filled next.',
  'impl-done': 'Every character has been consumed and the stack has unwound. The root recorded at the first value is the answer.',
}

const SCENE_TEXT = {
  'req-goal': 'The input is a string such as a root value followed by up to two parenthesised child groups. The task is to rebuild the binary tree it describes and return its root.',
  'intuition-stack': 'Only the nodes whose groups are still open need to be remembered. The stack holds exactly those nodes, so the top of the stack is always the node that the next group belongs to.',
  'expected-answer': 'The answer is a tree whose left and right children follow the order of the groups. An empty group such as "()" leaves that child absent without shifting the other child.',
}

const TONE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  focus: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  open: { background: 'var(--surface2, var(--surface))', color: 'var(--text)' },
}

// The input string with the character being read marked.
function Tape({ input, index, done }) {
  return <div aria-label="Input string" style={{ fontFamily: 'monospace', letterSpacing: 2 }}>
    {[...input].map((char, at) => {
      const now = at === index && !done
      return <span key={at} style={{ ...(now ? TONE.focus : TONE.plain), padding: '2px 4px', borderRadius: 4, border: '1px solid var(--border)', marginRight: 2 }}>{char}</span>
    })}
    {done && <span style={{ marginLeft: 8 }}><em>end</em></span>}
  </div>
}

// The stack from bottom to top; the top is the node that receives the next group.
function Stack({ frame, nodes }) {
  if (!frame.stack.length) return <p><em>empty</em></p>
  return <ol aria-label="Stack of open nodes" style={{ display: 'flex', gap: 6, listStyle: 'none', padding: 0 }}>
    {frame.stack.map((id, at) => {
      const tone = id === frame.focus ? TONE.focus : at === frame.stack.length - 1 ? TONE.open : TONE.plain
      return <li key={`${at}-${id}`} style={{ ...tone, fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)' }}>
        {nodes[id].value}{at === frame.stack.length - 1 ? ' (top)' : ''}
      </li>
    })}
  </ol>
}

// The tree built so far, drawn as nested lists so that empty slots are visible as "none".
function Tree({ frame }) {
  const nodes = frame.nodes
  if (frame.rootId === null || frame.rootId === undefined) return <p><em>no nodes yet</em></p>
  const render = id => {
    if (id === null || id === undefined) return <li><small>none</small></li>
    const node = nodes[id]
    const focused = id === frame.focus
    return <li>
      <span style={focused ? { ...TONE.focus, padding: '1px 6px', borderRadius: 4 } : { fontFamily: 'monospace' }}>{node.value}</span>
      {(node.left !== null || node.right !== null) && <ul>{render(node.left)}{render(node.right)}</ul>}
    </li>
  }
  return <ul aria-label="Tree built so far" style={{ fontFamily: 'monospace' }}>{render(frame.rootId)}</ul>
}

// The pseudocode line this frame runs.
function CodeLine({ activeLine }) {
  const text = code[activeLine - 1]
  if (!text) return null
  return <p><small>Code line {activeLine}:</small> <code>{text.trim()}</code></p>
}

// The comparison made when a node is attached to a group, when the frame makes one.
function CompareBox({ compare }) {
  if (!compare) return null
  return <p>
    <output>{compare.left.label} {compare.left.value}</output> {compare.op} <output>{compare.right.label} {compare.right.value}</output>
    {' '}— {compare.verdict}
  </p>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${FRAME_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text, frame: run.frames[0] }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (FRAME_FILTERS[id]) {
    const frames = beat?.frame ? [beat.frame] : run.frames.filter(FRAME_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>{frames.map((frame, index) => <section key={index}>
      <p>{frame.message}</p>
      <p>{FRAME_TEXT[id]}</p>
      <Tape input={run.input} index={frame.i} done={frame.phase === 'done'} />
      <p><small>Stack of open nodes (bottom to top):</small></p>
      <Stack frame={frame} nodes={frame.nodes} />
      <p><small>Tree so far:</small></p>
      <Tree frame={frame} />
      <CompareBox compare={frame.compare} />
      <CodeLine activeLine={frame.activeLine} />
    </section>)}</>
  }

  if (SCENE_TEXT[id]) {
    const frame = run.frames[run.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Tape input={run.input} index={0} done={false} />
      <Tree frame={frame} />
    </>
  }

  return null
}
