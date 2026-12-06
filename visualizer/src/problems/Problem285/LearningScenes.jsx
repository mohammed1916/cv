// Guided-story scenes for Inorder Successor in BST. Each scene is one pseudocode line, and it draws
// the tree from the frames that run on that line. Every picture reads the tree snapshot, the current
// node and the candidate stored in the frame, so seeking backward needs no history.
import { buildTrace, parseInput, code } from './algorithm.js'

// Scene ids follow the pseudocode line numbers used by the trace (line 1 is the header).
const LINE_SCENES = [
  { id: 'line-3-start', line: 3, title: 'Start at the root' },
  { id: 'line-5-compare', line: 5, title: 'Compare the node with the target' },
  { id: 'line-6-candidate', line: 6, title: 'Record a larger node as the candidate' },
  { id: 'line-7-left', line: 7, title: 'Look for a smaller candidate on the left' },
  { id: 'line-9-right', line: 9, title: 'Move right when the node is not larger' },
  { id: 'line-10-result', line: 10, title: 'Return the candidate' },
]

const SCENE_BY_ID = Object.fromEntries(LINE_SCENES.map(scene => [scene.id, scene]))

// Authored trees (not taken from the problem statement). Used only when a run never reaches a line.
const FALLBACK_INPUT = {
  3: '[[5,3,8,2,4],4]',
  5: '[[5,3,8,2,4],4]',
  6: '[[5,3,8,2,4],1]',
  7: '[[5,3,8,2,4],1]',
  9: '[[5,3,8,2,4],4]',
  10: '[[5,3,8,2,4],1]',
}

// Narration for each line. Each one says what the line checks and what the walk does with the answer.
export const SCENE_TEXT = {
  'line-3-start': 'The walk begins at the root, with no candidate yet. Every later step starts from the node the walk is standing on.',
  'line-5-compare': 'This line asks whether the current node is larger than the target. That single question decides which way the walk goes next.',
  'line-6-candidate': 'A node larger than the target is a possible successor. It replaces the earlier candidate, because it is now the closest larger key seen.',
  'line-7-left': 'After a candidate is recorded, the walk moves left. Keys smaller than the candidate can only be in its left subtree, so a closer answer may hide there.',
  'line-9-right': 'When the node is not larger than the target, neither it nor its left subtree can hold the successor. The walk moves right.',
  'line-10-result': 'The walk ends at a missing node. The last recorded candidate is the answer, or there is none if no node was larger than the target.',
}

// Returns the frames that run on one pseudocode line, with the trace they came from.
// If the run never reaches that line, uses an authored tree.
function framesFor(run, line) {
  const own = run.frames.filter(frame => frame.activeLine === line)
  if (own.length) return { frames: own, source: run.frames, sampleInput: null }
  const sample = buildTrace(parseInput(FALLBACK_INPUT[line]))
  return { frames: sample.frames.filter(frame => frame.activeLine === line), source: sample.frames, sampleInput: FALLBACK_INPUT[line] }
}

// The indices of every node the walk has stood on up to this frame, in order.
function trailTo(source, frame) {
  const end = source.indexOf(frame)
  return source.slice(0, end + 1).map(item => item.current).filter(index => index !== null && index !== undefined)
}

// Draws the tree by level from the frame's heap-layout snapshot.
function TreeLevels({ frame, visited }) {
  const { tree } = frame
  const levels = []
  for (let start = 0, size = 1; start < tree.length; start += size, size *= 2) {
    levels.push(Array.from({ length: Math.min(size, tree.length - start) }, (_, offset) => start + offset))
  }
  return <div aria-label="Binary search tree by level" style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center', overflowX: 'auto' }}>
    {levels.map((row, depth) => <div key={depth} style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
      {row.map(index => {
        const value = tree[index]
        const current = frame.current === index
        const best = frame.successorIndex === index
        const walked = visited.includes(index) && !current
        const style = {
          minWidth: 38, padding: '6px 8px', borderRadius: 999, textAlign: 'center', fontWeight: 700, position: 'relative',
          border: best ? '2px solid #16a34a' : current ? '2px solid #2563eb' : '1px solid var(--border)',
          background: best ? '#dcfce7' : current ? '#dbeafe' : walked ? 'var(--surface-muted, #f3f4f6)' : 'var(--surface)',
          color: best ? '#14532d' : current ? '#1e3a8a' : 'var(--text)',
          borderStyle: value === null ? 'dashed' : undefined,
          opacity: value === null ? 0.5 : 1,
          fontWeight: value === null ? 400 : 700,
        }
        return <span key={index} style={style}>
          {value ?? '·'}
          {current && <small style={{ display: 'block', fontSize: 9, fontWeight: 600 }}>now</small>}
          {best && <small style={{ display: 'block', fontSize: 9, fontWeight: 600 }}>best</small>}
        </span>
      })}
    </div>)}
  </div>
}

// The comparison the line makes, when the frame carries one.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    <output>{compare.left.value}</output> {compare.op} <output>{compare.right.value}</output>: {compare.verdict}
  </p>
}

export function getLearningSteps({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info || !run) return []
  const { frames, source } = framesFor(run, info.line)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[info.id]} ${frame.why}`, frame, trail: trailTo(source, frame) }))
}

export default function LearningScenes({ scene, run, beat }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info) return <p>{scene.title}</p>
  if (!run) return <p>No valid input.</p>
  const { frames, sampleInput, source } = framesFor(run, info.line)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const frame = beat?.frame ?? frames[0]
  const visited = beat?.trail ?? trailTo(source, frame)
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    {sampleInput && <p><em>This input never reaches this line, so the picture below uses an authored tree: {sampleInput}.</em></p>}
    <p><code>{code[frame.activeLine - 1]}</code></p>
    <p>Target <strong>{frame.target}</strong> · candidate successor <strong>{frame.successor ?? 'none'}</strong></p>
    <TreeLevels frame={frame} visited={visited} />
    <Comparison compare={frame.compare} />
    <p role="status">{frame.message}</p>
  </>
}
