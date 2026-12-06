// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { SCENE_TEXT, IMPLEMENTATION_FILTERS, edgeExamples, traceFor } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  top: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  hidden: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  cancelled: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5, textDecoration: 'line-through' },
}

// Shows the whole alphabet as a ring. The two compared letters are highlighted, so the consecutive rule is visible.
function AlphabetRing({ a, b }) {
  const diff = Math.abs(a.charCodeAt(0) - b.charCodeAt(0))
  const cancel = diff === 1 || diff === 25
  const wraps = diff === 25
  return <figure aria-label={`Alphabet for ${a} and ${b}`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
      {[...LETTERS].map(letter => {
        const hot = letter === a || letter === b
        return <span key={letter} style={{
          width: 26, textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, padding: '3px 0',
          border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
          background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>{letter}</span>
      })}
    </div>
    <figcaption>
      {a} and {b} {cancel ? 'are consecutive, so they cancel' : 'are not consecutive, so both stay'}
      {wraps ? ' (the alphabet wraps around)' : ''}.
    </figcaption>
  </figure>
}

// A row of letters. Each cell has a state (its colour) and an optional caption under it.
function LetterStrip({ label, cells }) {
  if (!cells.length) return <p><em>nothing is left</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{ ...CELL_STYLE.base, ...CELL_STYLE[cell.state] }}>
      <span>{cell.letter}</span>
      {cell.caption && <small style={{ fontSize: '0.7em' }}>{cell.caption}</small>}
    </span>)}
  </div>
}

// The stack drawn bottom to top, so the top letter is the one on the right.
function StackChips({ stack }) {
  if (!stack?.length) return <small>stack is empty</small>
  return <div aria-label="Stack" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
    <span>Stack (top on right):</span>
    {stack.map((letter, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{letter}</span>)}
  </div>
}

// Replays the frames of one run, using the stack of input positions they describe.
// Returns each position's state and, when stopFrame is given, the stack and pair just before that frame.
function replay(frames, length, stopFrame = null) {
  const status = Array(length).fill('kept')
  const open = []
  for (const frame of frames) {
    if (frame.at < 0) continue
    if (frame === stopFrame) return { status, stack: [...open], at: frame.at, top: open[open.length - 1] }
    if (frame.phase === 'push') open.push(frame.at)
    else if (frame.phase === 'remove') {
      const j = open.pop()
      status[j] = 'cancelled'
      status[frame.at] = 'cancelled'
    }
  }
  return { status, stack: open, at: -1, top: -1 }
}

// Finds the first frame matching test in the run. If the run never reaches it, uses an authored sample run instead.
function pickFrame(run, test, fallbackInput) {
  const own = run.frames.find(test)
  if (own) return { frames: run.frames, letters: run.input.s, frame: own }
  const sample = traceFor(fallbackInput)
  return { frames: sample.frames, letters: sample.input.s, frame: sample.frames.find(test) }
}

const touching = (x, y) => {
  const d = Math.abs(x.charCodeAt(0) - y.charCodeAt(0))
  return d === 1 || d === 25
}

const leftmostPair = text => {
  for (let i = 0; i + 1 < text.length; i++) if (touching(text[i], text[i + 1])) return i
  return -1
}

function Outcome({ run }) {
  const { status } = replay(run.frames, run.input.s.length)
  const cells = [...run.input.s].map((letter, i) => ({ letter, state: status[i], caption: status[i] === 'kept' ? '' : 'removed' }))
  return <>
    <LetterStrip label="Input letters" cells={cells} />
    <p>Result for the current input: <output>{run.result === '' ? 'empty string' : run.result}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const { status } = replay(sample.frames, sample.input.s.length)
  const cells = [...sample.input.s].map((letter, i) => ({ letter, state: status[i], caption: status[i] === 'kept' ? '' : 'removed' }))
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <LetterStrip label="Example letters" cells={cells} />
    <p>Result for this example: <output>{sample.result === '' ? 'empty string' : sample.result}</output></p>
  </section>
}

// Shows the first cancellation: the pair in the current string, then the string once they are gone.
function FirstRemoval({ run }) {
  const { frames, letters, frame } = pickFrame(run, f => f.phase === 'remove', '{"s":"cabd"}')
  const { stack, at, top } = replay(frames, letters.length, frame)
  const n = letters.length
  const before = [...stack, ...range(at, n)].map(i => ({ letter: letters[i], state: i === top || i === at ? 'pair' : 'kept', caption: '' }))
  const afterIndices = [...stack.slice(0, -1), ...range(at + 1, n)]
  const after = afterIndices.map(i => ({ letter: letters[i], state: 'kept', caption: '' }))
  const left = stack.length >= 2 ? letters[stack[stack.length - 2]] : null
  const right = at + 1 < n ? letters[at + 1] : null
  return <>
    <LetterStrip label="Before the removal" cells={before} />
    <LetterStrip label="After the removal" cells={after} />
    <p>{left && right
      ? <>Removing {letters[top]} and {letters[at]} brings <output>{left}</output> next to <output>{right}</output>, and that new pair is checked next.</>
      : <>Removing {letters[top]} and {letters[at]} leaves no new neighbours in this run.</>}</p>
  </>
}

// Two possible orders for bcd. The stack follows the leftmost rule and gives the answer the problem asks for.
function LeftmostChoice() {
  const word = 'bcd'
  const options = [
    { pair: [0, 1], text: 'Remove b and c first, which leaves d.' },
    { pair: [1, 2], text: 'Remove c and d first, which leaves b.' },
  ]
  const stackAnswer = traceFor(`{"s":"${word}"}`).result
  return <>
    {options.map(option => <LetterStrip key={option.text} label={option.text}
      cells={[...word].map((letter, i) => ({ letter, state: option.pair.includes(i) ? 'pair' : 'kept', caption: '' }))} />)}
    <p>Stack result for {word}: <output>{stackAnswer}</output>, the leftmost order.</p>
  </>
}

// The stack below the top is hidden. Only the top is compared with the incoming letter.
function TopNeighbour({ run }) {
  const { frame } = pickFrame(run, f => f.phase === 'push' && f.stack.length >= 3, '{"s":"aceb"}')
  const below = frame.stack.slice(0, -1)
  const cells = below.map((letter, i) => i === below.length - 1
    ? { letter, state: 'top', caption: 'top' }
    : { letter, state: 'hidden', caption: 'hidden' })
  cells.push({ letter: frame.letter, state: 'pair', caption: 'incoming' })
  return <>
    <LetterStrip label="Stack and incoming letter" cells={cells} />
    <p>{frame.letter} is compared only with the top letter {frame.top}.</p>
  </>
}

// A cancel exposes the letter below. That letter becomes the new top.
function RevealedTop({ run }) {
  const { frame } = pickFrame(run, f => f.phase === 'remove' && f.stack.length >= 1, '{"s":"cabd"}')
  const beforeLetters = [...frame.stack, frame.top]
  const before = beforeLetters.map((letter, i) => i === beforeLetters.length - 1
    ? { letter, state: 'pair', caption: 'cancels' }
    : { letter, state: 'kept', caption: '' })
  const after = frame.stack.map((letter, i) => i === frame.stack.length - 1
    ? { letter, state: 'top', caption: 'new top' }
    : { letter, state: 'kept', caption: '' })
  return <>
    <LetterStrip label="Stack before the cancel" cells={before} />
    <LetterStrip label="Stack after the cancel" cells={after} />
    <p>{frame.letter} cancels {frame.top}, so {frame.stack[frame.stack.length - 1]} is now the top and can meet the next letter.</p>
  </>
}

// One decision per input letter: pushed, or cancelling the top. Every letter is read once.
function Decisions({ run }) {
  const n = run.input.s.length
  const decided = Array(n).fill(null)
  for (const frame of run.frames) if (frame.at >= 0) decided[frame.at] = frame.phase
  const { status } = replay(run.frames, n)
  const cells = [...run.input.s].map((letter, i) => {
    if (decided[i] === 'remove') return { letter, state: 'cancelled', caption: 'cancels top' }
    if (status[i] === 'cancelled') return { letter, state: 'cancelled', caption: 'removed later' }
    return { letter, state: 'kept', caption: 'pushed' }
  })
  const cancels = decided.filter(phase => phase === 'remove').length
  return <>
    <LetterStrip label="Decision for each letter" cells={cells} />
    <p>{n - cancels} letters are pushed and {cancels} cancel the top. Each letter gets one decision, so the pass takes n steps.</p>
  </>
}

// Repeated scanning: each removal starts a new scan of the whole current string.
function RescanSteps({ run }) {
  let text = run.input.s
  let pos = leftmostPair(text)
  const passes = [{ text, pos }]
  while (pos >= 0) {
    text = text.slice(0, pos) + text.slice(pos + 2)
    pos = leftmostPair(text)
    passes.push({ text, pos })
  }
  return <>
    <ol>{passes.map((pass, k) => <li key={k}>
      <LetterStrip label={`Scan ${k + 1}`} cells={[...pass.text].map((letter, i) => ({
        letter, state: i === pass.pos || i === pass.pos + 1 ? 'pair' : 'kept', caption: '',
      }))} />
    </li>)}</ol>
    <p>{passes.length - 1} removals take {passes.length} scans, because every removal starts a new scan of the whole string.</p>
  </>
}

// Each step of the stack keeps one copy of the answer so far. Copying it again and again costs time.
function Rebuilds({ run }) {
  const steps = run.frames.filter(frame => frame.at >= 0)
  return <>
    <ol>{steps.map((frame, k) => <li key={k}>
      <LetterStrip label={`Built string after letter ${k + 1}`} cells={frame.stack.map((letter, i, arr) => ({
        letter, state: i === arr.length - 1 ? 'top' : 'kept', caption: '',
      }))} />
    </li>)}</ol>
    <p>Each row is the string built so far. Writing a fresh copy for every letter is the extra cost this method pays.</p>
  </>
}

// Marking pairs in one pass misses pairs that only form after a removal.
function MarkPass() {
  const word = 'cabd'
  const marked = Array(word.length).fill(false)
  for (let i = 0; i + 1 < word.length; i++) {
    if (!marked[i] && !marked[i + 1] && touching(word[i], word[i + 1])) {
      marked[i] = true
      marked[i + 1] = true
    }
  }
  const kept = [...word].filter((_, i) => !marked[i]).join('')
  const correct = traceFor(`{"s":"${word}"}`).result
  return <>
    <LetterStrip label="Marked pairs in the first pass" cells={[...word].map((letter, i) => ({ letter, state: marked[i] ? 'pair' : 'kept', caption: marked[i] ? 'marked' : '' }))} />
    <p>Removing only the marked letters leaves <output>{kept}</output>, but the correct answer is <output>{correct === '' ? 'empty string' : correct}</output>. The pair c and d touches only after a and b are gone.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {frame.top && frame.letter && <AlphabetRing a={frame.top} b={frame.letter} />}
      <StackChips stack={frame.stack} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-consecutive') return <>
    <p>{SCENE_TEXT[id]}</p>
    <AlphabetRing a="c" b="d" />
    <AlphabetRing a="a" b="z" />
  </>

  if (id === 'req-adjacent-removal') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstRemoval run={run} />
  </>

  if (id === 'req-leftmost-result') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LeftmostChoice />
  </>

  if (id === 'intuition-top-is-neighbour') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TopNeighbour run={run} />
  </>

  if (id === 'intuition-cancel-reveals') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RevealedTop run={run} />
  </>

  if (id === 'intuition-push-or-cancel' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Decisions run={run} />
  </>

  if (id === 'alt-repeat-scan') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RescanSteps run={run} />
  </>

  if (id === 'alt-rebuild-string') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Rebuilds run={run} />
  </>

  if (id === 'alt-two-passes') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MarkPass />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
