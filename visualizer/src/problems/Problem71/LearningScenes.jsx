// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs, each tied to an edge scene.
export const edgeExamples = [
  { sceneId: 'edge-root-parent', label: 'Parent markers at the root', input: '/../a/..' },
  { sceneId: 'edge-double-slash', label: 'Doubled slashes', input: '/x//y/' },
  { sceneId: 'edge-dots-name', label: 'Dots inside a name', input: '/a/.../b' },
]

// Authored sample paths for the requirement, intuition and selection scenes.
const SAMPLE_BY_SCENE = {
  'req-pieces': '/a//b/',
  'req-markers': '/a/./b/',
  'req-parent-root': '/a/../../b',
  'intuition-stack-top': '/a/b/c/../d',
  'intuition-one-pass': '/a/b/../../c',
  'chosen-strategy': '/a/b/../c/..',
}

// Each implementation scene shows the frames of one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-split': frame => frame.action === 'split' || frame.action === 'init',
  'impl-skip': frame => frame.action === 'skip',
  'impl-pop': frame => frame.action === 'pop' || frame.action === 'pop-empty',
  'impl-push': frame => frame.action === 'push',
  'impl-join': frame => frame.action === 'join',
}

const IMPLEMENTATION_TEXT = {
  'impl-split': 'Cut the path at every slash and start with an empty stack, so the location is the root.',
  'impl-skip': 'An empty piece or a current-directory marker is compared with the markers and changes nothing.',
  'impl-pop': 'A parent marker removes the innermost directory. When the stack is empty it has nothing to remove.',
  'impl-push': 'Any other piece is a directory name, so it becomes the new top of the stack.',
  'impl-join': 'Join the stack from the root down with slashes and put one slash in front.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is one absolute Unix-style path that starts with a slash. The output is its canonical form: one slash between names, no current-directory pieces, and each parent marker removes the directory above it.',
  'expected-answer': 'The answer always starts with a single slash. It has no trailing slash unless it is the root itself. If the parent markers climb past the root, the location simply stays at the root.',
  'req-pieces': 'Splitting at every slash gives pieces. Doubled or trailing slashes produce empty pieces, and those do not name a directory.',
  'req-markers': 'A single dot names the current directory, so it is ignored. An empty piece is ignored too. Only a name, or a double dot, changes the stack.',
  'req-parent-root': 'A double dot removes the innermost directory. At the root there is nothing to remove, so the marker is ignored and the location stays at the root.',
  'edge-root-parent': 'Parent markers at the very start cannot climb above the root. The stack stays empty for them, and the names after them are read normally.',
  'edge-double-slash': 'Doubled slashes create empty pieces between names. Each empty piece is skipped, so the answer has exactly one slash between names.',
  'edge-dots-name': 'Three dots are an ordinary directory name, not a marker. Only exactly "." and ".." have special meaning, so the name is pushed like any other.',
  'intuition-stack-top': 'A parent marker only ever removes the top of the stack. The directories below it are untouched, so the stack is the right structure for this rule.',
  'intuition-one-pass': 'Each piece is read once, from left to right. Every decision is made from the piece and the current top, so no second pass is needed.',
  'chosen-strategy': 'The stack keeps the directories in order and removes the innermost one on a parent marker. It takes one pass, so the time is O(n) and the space is O(n).',
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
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

// Shows the pieces of the split. The current piece is outlined, and earlier pieces are dimmed.
function PathStrip({ parts, index, finished }) {
  if (!parts?.length) return <p><em>no pieces</em></p>
  return <div aria-label="Pieces from the split" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {parts.map((part, i) => {
      const current = i === index
      const done = finished || i < index
      return <span key={i} style={{
        fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: current ? '2px solid var(--primary)' : '1px solid var(--border)',
        background: current ? 'var(--primary)' : 'var(--surface)', color: current ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: done && !current ? 0.55 : 1, fontWeight: current ? 700 : 400,
      }}>{part === '' ? '(empty)' : part}</span>
    })}
  </div>
}

// Two values the frame compares: a piece against a marker, or the stack size against zero.
function Compare({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} <output>{String(compare.left.value)}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{String(compare.right.value)}</output>. {compare.verdict}
  </p>
}

// The stack drawn bottom to top, so the innermost directory is on the right.
function StackChips({ stack }) {
  if (!stack?.length) return <small>stack is empty: at root</small>
  return <div aria-label="Directory stack" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Stack (top on right):</span>
    {stack.map((name, i) => <span key={i} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{name}</span>)}
  </div>
}

// One beat per frame: what it does, why, and the stack it leaves behind.
function FrameList({ frames }) {
  return <ol>{frames.map((frame, k) => <li key={k}>
    <p>{frame.message}</p>
    <PathStrip parts={frame.parts} index={frame.index} finished={frame.phase === 'done'} />
    <Compare compare={frame.compare} />
    <StackChips stack={frame.stack} />
    {frame.why && <p><small>{frame.why}</small></p>}
  </li>)}</ol>
}

// The live run: the input path and the canonical result it produces.
function RunSummary({ run }) {
  return <>
    <p>Input path: <code>{run.input}</code></p>
    <p>Canonical result: <output>{run.result}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <FrameList frames={frames} />
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RunSummary run={run} />
  </>

  const example = edgeExamples.find(item => item.sceneId === id)
  const sampleInput = example?.input ?? SAMPLE_BY_SCENE[id]
  if (sampleInput) {
    const sample = traceFor(sampleInput)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {example && <p><strong>{example.label}</strong></p>}
      <p>Sample path: <code>{sampleInput}</code>, result <output>{sample.result}</output></p>
      <FrameList frames={sample.frames} />
    </>
  }

  return <p>{SCENE_TEXT[id]}</p>
}
