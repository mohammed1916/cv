// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'
const MAX_FRAMES = 12
const WINDOW = 6

// Authored example inputs. Results are computed by the solver, never typed in by hand.
const traceFor = text => buildTrace(parseInput(text))

const edgeExamples = [
  { sceneId: 'edge-single-letter', label: 'One letter', input: 'q' },
  { sceneId: 'edge-wrap-az', label: 'z then a wraps around', input: 'yzab' },
  { sceneId: 'edge-no-adjacent', label: 'No consecutive pair', input: 'aceg' },
  { sceneId: 'edge-repeats', label: 'Repeated letter', input: 'aaa' },
]

// Phases of the trace that each implementation scene shows.
const IMPL_PHASES = {
  'impl-start': ['init'],
  'impl-read': ['scan'],
  'impl-link': ['extend', 'restart'],
  'impl-record': ['record'],
  'impl-finish': ['done'],
}

export const SCENE_TEXT = {
  'input-output': 'The input is a lowercase string s. The output is how many distinct non-empty substrings of s are also substrings of the infinite wraparound string ...zabcd...z...',
  'expected-answer': 'For the current input, the answer is the sum of the best run for each letter. The picture below shows that sum.',
  'req-wrap-order': 'A run is a piece of s where each letter is the next letter in the wrap order. After z comes a, so "za" is a valid run, but "az" is not.',
  'intuition-keep-longest': 'Every run ends with some letter. For a fixed ending letter, the longer run contains every shorter run that ends with the same letter as its suffix. So only the longest run per letter needs to be kept.',
  'intuition-sum-of-bests': 'Each distinct run is counted once: it has exactly one ending letter and one length. Adding the best run of every letter therefore counts every distinct substring once.',
  'chosen-strategy': 'The method keeps 26 numbers, one per letter. A single pass updates one of them per letter read, so the work is linear in the length of s.',
  'edge-single-letter': 'A single letter is one run of length 1, so the answer is 1.',
  'edge-wrap-az': 'Here z is followed by a, so the wrap-around pair counts as a run. y, z, a and b form one run through the wrap, so the best runs are 1, 2, 3 and 4.',
  'edge-no-adjacent': 'No two neighbouring letters follow each other, so every run has length 1 and the answer is the number of distinct letters.',
  'edge-repeats': 'Repeating a letter does not extend a run, because a letter does not follow itself. The same substring is then counted only once.',
  'impl-start': 'Create 26 best-run slots, one per letter, all zero. No run has been seen yet.',
  'impl-read': 'Read the next letter. The loop decides whether it extends the run before it.',
  'impl-link': 'Compare the letter with the one before it. If it is the next letter in the wrap order, the run grows; otherwise a new run starts at 1.',
  'impl-record': 'Keep the longer of the stored best run and the current run for this letter.',
  'impl-finish': 'Every letter best run is final. Their sum is the number of distinct substrings.',
  'alt-enumerate': 'A slower method lists every substring and checks each one. There are n(n+1)/2 substrings, so checking them all costs far more than one pass with 26 slots.',
}

// Substrings of s that end at index end and are runs in the wrap order, shortest first.
function runsEndingAt(s, end) {
  const out = [s[end]]
  let start = end
  while (start > 0 && (s.charCodeAt(start) - s.charCodeAt(start - 1) + 26) % 26 === 1) {
    start -= 1
    out.unshift(s.slice(start, end + 1))
  }
  return out
}

function LetterStrip({ label, letters, hot = [], captions = {} }) {
  if (!letters.length) return <p><em>nothing to show</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...letters].map((letter, i) => <span key={i} style={{
      minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
      border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
      background: hot.includes(i) ? 'var(--primary)' : 'var(--surface)',
      color: hot.includes(i) ? 'var(--on-primary, #fff)' : 'var(--text)',
      fontWeight: hot.includes(i) ? 700 : 400,
    }}>
      <span>{letter}</span>
      {captions[i] && <small style={{ fontSize: '0.7em' }}>{captions[i]}</small>}
    </span>)}
  </div>
}

// Best run per letter. Letters with a value are shaded; the active letter is highlighted.
function BestGrid({ best, active = null }) {
  return <div aria-label="Best run per letter" style={{ display: 'grid', gridTemplateColumns: 'repeat(13, minmax(0, 1fr))', gap: 4, margin: '8px 0' }}>
    {[...LETTERS].map((letter, i) => {
      const hot = letter === active
      const filled = best[i] > 0
      return <span key={letter} style={{
        textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, padding: '3px 0', fontSize: 12,
        border: '1px solid var(--border)',
        background: hot ? 'var(--primary)' : filled ? 'var(--surface2, var(--surface))' : 'var(--surface)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: filled || hot ? 1 : 0.45,
        fontWeight: hot ? 700 : 400,
      }}>{letter}:{best[i]}</span>
    })}
  </div>
}

// The full alphabet as a ring. The two letters are highlighted, and the caption states whether b follows a.
function WrapRing({ a, b }) {
  const follows = (b.charCodeAt(0) - a.charCodeAt(0) + 26) % 26 === 1
  return <figure aria-label={`Wrap order for ${a} and ${b}`} style={{ margin: '8px 0' }}>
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
    <figcaption>{b} {follows ? 'follows' : 'does not follow'} {a} in the wrap order{follows ? ', so the run continues' : ', so the run breaks'}.</figcaption>
  </figure>
}

function Outcome({ run }) {
  const finalBest = run.frames[run.frames.length - 1].best
  return <>
    <LetterStrip label="Input letters" letters={run.input.slice(0, 40)} />
    {run.input.length > 40 && <p><small>{run.input.length - 40} more letters not shown.</small></p>}
    <BestGrid best={finalBest} />
    <p>Sum of best runs: <output>{run.result}</output></p>
  </>
}

function WrapOrderExamples() {
  const pairs = [['c', 'd'], ['z', 'a'], ['c', 'e']]
  return <>
    {pairs.map(([a, b]) => <WrapRing key={a + b} a={a} b={b} />)}
  </>
}

function KeepLongest() {
  const word = 'xyzab'
  const end = word.length - 1
  const runs = runsEndingAt(word, end)
  return <>
    <LetterStrip label="Word" letters={word} hot={[end]} />
    <p>Runs that end with '{word[end]}', shortest first:</p>
    <ol>{runs.map(run => <li key={run}><code>{run}</code></li>)}</ol>
    <p>Each shorter run is a suffix of the longest one, so keeping the length {runs[runs.length - 1].length} for '{word[end]}' accounts for all {runs.length} of them.</p>
  </>
}

function SumOfBests() {
  const word = 'zab'
  const all = []
  for (let end = 0; end < word.length; end++) all.push(...runsEndingAt(word, end))
  const { result, frames } = traceFor(word)
  const finalBest = frames[frames.length - 1].best
  return <>
    <LetterStrip label="Word" letters={word} />
    <p>Every distinct run: {all.map(run => <code key={run} style={{ marginInlineEnd: 6 }}>{run}</code>)}</p>
    <BestGrid best={finalBest} />
    <p>Count of distinct runs: <output>{all.length}</output>. Sum of best runs from the solver: <output>{result}</output>. They match.</p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const finalBest = sample.frames[sample.frames.length - 1].best
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <LetterStrip label="Example letters" letters={example.input} />
    <BestGrid best={finalBest} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

// Shows the frames of the trace for one kind of step, with the letters around the cursor and the best values so far.
function ImplementationFrames({ run, phases }) {
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const shown = frames.slice(0, MAX_FRAMES)
  return <>
    <ol>{shown.map((frame, k) => {
      const from = Math.max(0, frame.i - WINDOW)
      const to = Math.min(run.input.length, frame.i + WINDOW + 1)
      const letters = run.input.slice(from, to)
      const hot = frame.i >= 0 ? [frame.i - from] : []
      return <li key={k}>
        <LetterStrip label={`Letters around index ${frame.i}`} letters={letters} hot={hot} />
        <p>Run length now: <output>{frame.run}</output></p>
        <BestGrid best={frame.best} active={frame.letter} />
        <p>{frame.message}</p>
      </li>
    })}</ol>
    {frames.length > MAX_FRAMES && <p><small>Showing the first {MAX_FRAMES} of {frames.length} steps.</small></p>}
  </>
}

function ChosenStrategy({ run }) {
  const finalBest = run.frames[run.frames.length - 1].best
  return <>
    <BestGrid best={finalBest} />
    <p>{SCENE_TEXT['chosen-strategy']} The sum of these 26 values is <output>{run.result}</output>.</p>
  </>
}

// Authored list of the walkthrough scenes. Wiring can read this to build the chapter list.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'req-wrap-order', title: 'Wrap order' },
  { id: 'intuition-keep-longest', title: 'Keep the longest run' },
  { id: 'intuition-sum-of-bests', title: 'Sum the best runs' },
  { id: 'chosen-strategy', title: 'Chosen strategy' },
  { id: 'edge-single-letter', title: 'One letter' },
  { id: 'edge-wrap-az', title: 'z then a' },
  { id: 'edge-no-adjacent', title: 'No adjacent pair' },
  { id: 'edge-repeats', title: 'Repeated letters' },
  { id: 'impl-start', title: 'Start' },
  { id: 'impl-read', title: 'Read a letter' },
  { id: 'impl-link', title: 'Extend or restart' },
  { id: 'impl-record', title: 'Record best' },
  { id: 'impl-finish', title: 'Finish' },
  { id: 'alt-enumerate', title: 'Alternative: list substrings' },
]

// One beat per frame for implementation scenes, one text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = IMPL_PHASES[scene.id]
  if (phases) {
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (!frames.length) return [{ title: scene.title, narration: 'This step does not run for the current input.' }]
    return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPL_PHASES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <ImplementationFrames run={run} phases={IMPL_PHASES[id]} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-wrap-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WrapOrderExamples />
  </>

  if (id === 'intuition-keep-longest') return <>
    <p>{SCENE_TEXT[id]}</p>
    <KeepLongest />
  </>

  if (id === 'intuition-sum-of-bests') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SumOfBests />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ChosenStrategy run={run} />
  </>

  if (id === 'alt-enumerate') {
    const n = run.input.length
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>For the current input of length {n}, that is <output>{(n * (n + 1)) / 2}</output> substrings to check.</p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
