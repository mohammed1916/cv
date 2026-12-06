// Guided-story scenes for Problem 591. Every beat is one frame of the real buildTrace run.
import { buildTrace } from './algorithm.js'

const NARRATION = {
  start: 'Scan the code from left to right with an empty stack. A valid code is one enclosing tag, so the first character has to open a tag.',
  open: tag => `The scan reads an opening tag named ${tag}. Its name is valid, so push it onto the stack and wait for its matching close.`,
  close: tag => `A closing tag named ${tag} starts here. It must match the tag on top of the stack. It matches, so pop that tag.`,
  cdata: 'A CDATA section starts here. Its content is copied literally up to the ]]> delimiter, so tags inside it do not affect the stack.',
  reject: 'The scan stops here because a rule is broken. The code cannot be valid, so the answer is false.',
  done: frame => frame.result
    ? 'The scan reached the end with an empty stack, and every tag closed in order. The answer is true.'
    : 'The scan finished, but the stack still holds open tags or a rule was broken. The answer is false.',
}

// One beat per frame, built only from the trace frames.
export function getLearningSteps({ scene, run }) {
  const trace = run ?? (scene?.input !== undefined ? buildTrace(scene.input) : null)
  if (!trace) return []
  return trace.frames.map((frame, n) => {
    const narrate = NARRATION[frame.phase]
    const narration = typeof narrate === 'function'
      ? (frame.phase === 'done' ? narrate(frame) : narrate(frame.tag))
      : narrate
    const titles = { start: 'Start the scan', open: 'Push an open tag', close: 'Pop a matching close', cdata: 'Copy a CDATA section', reject: 'Reject the code', done: 'Decide the answer' }
    return { id: `${trace.input}-${n}`, title: titles[frame.phase] ?? 'Scan step', narration, frame }
  })
}

// The code as characters, with the scan position marked and the stack shown as a column.
function ScanStrip({ code, index }) {
  return <div role="img" aria-label="Code being scanned" style={{ fontFamily: 'monospace', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
    {[...code].map((ch, i) => <span key={i} style={{ padding: '1px 0', background: i === index ? 'color-mix(in srgb, var(--accent, #0891b2) 35%, var(--surface2))' : 'transparent', fontWeight: i === index ? 700 : 400 }}>{ch}</span>)}
  </div>
}

function StackColumn({ stack }) {
  if (!stack.length) return <p>Stack is empty.</p>
  return <ol role="list" aria-label="Tag stack, top last" style={{ fontFamily: 'monospace', paddingLeft: 20 }}>
    {stack.map((name, i) => <li key={i}>{name}{i === stack.length - 1 ? '  (top)' : ''}</li>)}
  </ol>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = sceneRun ?? beat?.run
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? beat?.step?.frame ?? run.frames[run.frames.length - 1]
  return <>
    <ScanStrip code={run.input} index={frame.index} />
    <StackColumn stack={frame.stack} />
    {frame.phase === 'done'
      ? <p role="status">Result: <strong>{frame.valid ? 'valid' : 'invalid'}</strong></p>
      : <p role="status">{beat?.narration ?? frame.message}</p>}
  </>
}
