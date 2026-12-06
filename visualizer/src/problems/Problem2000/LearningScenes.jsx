// Scenes for the guided story. Edge cases use authored examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm'
import { edgeExamples } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = (on, extra = {}) => ({
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: '3px 8px', minWidth: 28,
  fontFamily: 'monospace', color: 'var(--text)', borderRadius: 6,
  border: on ? '2px solid var(--text)' : '1px solid var(--border)',
  background: on ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  ...extra,
})

// The word as indexed letters. marks: { left, right, boundary } highlight single positions.
function WordRow({ chars, marks = {} }) {
  return <div aria-label="Word" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {chars.map((c, i) => <span key={i} style={chip(i === marks.left || i === marks.right || i === marks.boundary)}
      data-index={i}>
      {c}<small style={{ color: 'var(--text-dim)' }}>{marks.boundary === i ? 'end' : i === marks.left ? 'l' : i === marks.right ? 'r' : i}</small>
    </span>)}
  </div>
}

function ExampleRow({ example }) {
  const { word, ch } = example
  const { result } = buildTrace(example)
  const boundary = word.indexOf(ch)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <WordRow chars={[...word]} marks={{ boundary: boundary >= 0 ? boundary : undefined }} />
    <output aria-label="Answer for this example">{`${word} with ${ch} → ${result}`}</output>
  </div>
}

// Boundary is the index of the first ch; -1 when the letter is absent.
const boundaryOf = run => run.input.word.indexOf(run.input.ch)

// The whole word, with the prefix up to the boundary kept bright and the suffix dimmed.
function PrefixRow({ word, boundary }) {
  return <div aria-label="Prefix row" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...word].map((c, i) => <span key={i} style={chip(i === boundary, { opacity: boundary >= 0 && i > boundary ? 0.45 : 1 })} data-index={i}>
      {c}<small style={{ color: 'var(--text-dim)' }}>{i === boundary ? 'end' : i}</small>
    </span>)}
  </div>
}

// Lists each mirrored pair inside the prefix; the middle index of an odd-length prefix stays put.
function MirrorPairs({ word, boundary }) {
  const pairs = []
  for (let l = 0, r = boundary; l < r; l++, r--) pairs.push([l, r])
  return <section aria-label="Mirror pairs">
    <ul>{pairs.map(([l, r]) => <li key={l}>{word[l]} at {l} swaps with {word[r]} at {r}</li>)}</ul>
    {boundary > 0 && boundary % 2 === 0 ? <p>Index {boundary / 2} is the middle and stays in place.</p> : null}
  </section>
}

// Pushes the prefix letters, then shows the pop order, which is the reversed prefix.
function StackPrefix({ word, boundary }) {
  const stack = [...word.slice(0, boundary + 1)]
  return <section aria-label="Prefix stack">
    <StackChips stack={stack} />
    <p>Pop order: <output>{stack.slice().reverse().join('')}</output></p>
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (beat?.step) {
    const { chars, left, right, boundary } = beat.step.snapshot
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <WordRow chars={chars} marks={{ left, right, boundary: right < 0 ? boundary : undefined }} />
      <small>{beat.step.message}</small>
    </div>
  }
  if (run && ['intuition-boundary', 'intuition-mirror', 'alt-slice-reverse', 'alt-stack', 'alt-build-backwards', 'chosen-two-pointers'].includes(id)) {
    const { word } = run.input
    const boundary = boundaryOf(run)
    if (boundary < 0) return <>
      <p>{`${run.input.ch} does not occur, so there is no prefix to reverse.`}</p>
      <WordRow chars={[...word]} />
    </>
    if (id === 'intuition-boundary') return <PrefixRow word={word} boundary={boundary} />
    if (id === 'intuition-mirror') return <>
      <PrefixRow word={word} boundary={boundary} />
      <MirrorPairs word={word} boundary={boundary} />
    </>
    if (id === 'alt-slice-reverse') return <>
      <p>Prefix slice: <output>{word.slice(0, boundary + 1)}</output></p>
      <p>Reversed slice: <output>{[...word.slice(0, boundary + 1)].reverse().join('')}</output></p>
      <p>Joined with suffix: <output>{run.result}</output></p>
    </>
    if (id === 'alt-stack') return <StackPrefix word={word} boundary={boundary} />
    if (id === 'alt-build-backwards') return <>
      <WordRow chars={[...word.slice(0, boundary + 1)].reverse()} />
      <p>Appended from index {boundary} down to 0, then the suffix is added unchanged.</p>
    </>
    const firstSwap = run.frames.find(frame => frame.phase === 'swap')
    if (!firstSwap) return <p>No swap runs for this input.</p>
    return <>
      <WordRow chars={firstSwap.snapshot.chars} marks={{ left: firstSwap.snapshot.left, right: firstSwap.snapshot.right }} />
      <p>First swap: {firstSwap.message}</p>
    </>
  }
  if (id === 'input-output' && run) return <>
    <p>The word and the letter ch are the input; the reversed word is the output.</p>
    <WordRow chars={[...run.input.word]} marks={{ boundary: run.input.word.indexOf(run.input.ch) }} />
  </>
  if (id === 'expected-answer' && run) return <output aria-label="Expected answer">{run.result}</output>
  if (id === 'occurrence-rule') return <ExampleRow example={edgeExamples.laterCopies} />
  if (id === 'edge-boundary-first') return <ExampleRow example={edgeExamples.boundaryFirst} />
  if (id === 'edge-absent') return <ExampleRow example={edgeExamples.absent} />
  if (id === 'edge-boundary-last') return <ExampleRow example={edgeExamples.boundaryLast} />
  if (id === 'edge-single-character') return <ExampleRow example={edgeExamples.singleChar} />
  if (id === 'edge-odd-middle') return <ExampleRow example={edgeExamples.oddMiddle} />
  if (id === 'edge-later-copies') return <ExampleRow example={edgeExamples.laterCopies} />
  if (id === 'edge-input-limits' || id === 'edge-invalid-input') return <p role="note">Inputs outside the lowercase word rules never reach the trace.</p>
  return null
}
