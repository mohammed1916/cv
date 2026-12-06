// Scenes for the guided story. Every beat is one trace frame, so the picture matches the code line it names.
import { fromLevelOrder } from '../../components/shared/binaryTree.js'
import BinaryTreeView from '../../components/shared/BinaryTreeView'

// Each scene owns a group of trace phases. The beats are the frames in that group, in order.
const SCENE_PHASES = {
  'serialize-walk': ['init', 'serialize'],
  'serialize-done': ['serialize_done'],
  'deserialize-read': ['deserialize'],
  'deserialize-done': ['done'],
}

const FALLBACK_TEXT = {
  'serialize-walk': 'Walk the tree in preorder. Each node writes its value, and each missing child writes N.',
  'serialize-done': 'The tokens are joined with commas into one string.',
  'deserialize-read': 'Split the string and read tokens from left to right. N returns no node; a value creates one and reads its children.',
  'deserialize-done': 'Every token has been read, so the rebuilt tree is returned.',
}

const TOKEN_STYLE = {
  base: { padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 4, fontFamily: 'monospace', fontSize: 12 },
  consumed: { opacity: 0.5 },
  active: { border: '2px solid #d97706', background: '#fef3c7', fontWeight: 700, color: '#0f172a' },
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  return frames.map(frame => ({ title: scene.title, narration: frame.why ?? frame.message, frame }))
}

// The tree, with the nodes visited (serialize) or built (deserialize) highlighted, and the token string under it.
function TreeAndTokens({ run, frame }) {
  const root = fromLevelOrder(run.input)
  const deserializing = frame.phase === 'deserialize' || frame.phase === 'done'
  const states = {}
  if (deserializing) {
    for (const node of frame.built) states[node.path] = 'built'
  } else {
    for (const path of frame.visited) states[path] = 'done'
  }
  if (frame.current !== null && !frame.currentMissing) states[frame.current] = 'current'

  const tokens = frame.serialized !== null ? frame.serialized.split(',') : frame.tokens
  const readUpTo = frame.phase === 'done' ? tokens.length : frame.pointer

  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <section aria-label="Tree">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>{deserializing ? 'Rebuilding nodes (green = built)' : 'Visiting nodes in preorder (blue = visited)'}</h4>
      {root ? <BinaryTreeView root={root} states={states} label="Tree for serialization" /> : <p>The tree is empty, so the only token is N.</p>}
    </section>
    <section aria-label="Token string">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>{deserializing ? 'Tokens read (pointer in amber)' : 'Tokens written'}</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, minHeight: 30, alignItems: 'center' }}>
        {tokens.length === 0 ? <small>no tokens yet</small> : tokens.map((token, index) => {
          const active = deserializing ? index === frame.pointer : index === tokens.length - 1 && frame.serialized === null
          const consumed = deserializing && readUpTo !== null && index < readUpTo
          return <span key={index} style={{ ...TOKEN_STYLE.base, ...(consumed ? TOKEN_STYLE.consumed : null), ...(active ? TOKEN_STYLE.active : null) }}>{token}</span>
        })}
      </div>
    </section>
    {frame.compare && <p style={{ margin: 0, fontSize: 12 }}>
      Compare token <output>{frame.compare.left.value}</output> with <output>{frame.compare.right.value}</output>
      {' '}({frame.compare.op}): {frame.compare.verdict}
    </p>}
    {frame.phase === 'done' && <p style={{ margin: 0, fontSize: 12 }}>Rebuilt level order: <output>{JSON.stringify(frame.rebuilt)}</output></p>}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? (run ? getLearningSteps({ scene, run })[0]?.frame : undefined)
  if (!run || !frame) return <p>{FALLBACK_TEXT[scene.id] ?? scene.title}</p>
  return <>
    <p>{beat?.narration ?? frame.why ?? frame.message}</p>
    <TreeAndTokens run={run} frame={frame} />
  </>
}
