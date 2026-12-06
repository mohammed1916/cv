// Guided-story scenes for Word Pattern. Every picture reads the trace frames from algorithm.js,
// so each scene matches the pseudocode line it narrates. Edge scenes use the authored inputs below.
import { buildTrace, parseInput } from './algorithm.js'

// Authored inputs written for this site. Each edge scene is tied to one of them.
export const edgeExamples = [
  { sceneId: 'edge-length-mismatch', label: 'Counts differ', input: 'aaa x y' },
  { sceneId: 'edge-forward-conflict', label: 'One letter, two words', input: 'abba dog cat cat fish' },
  { sceneId: 'edge-reverse-conflict', label: 'One word, two letters', input: 'abba dog dog dog dog' },
  { sceneId: 'edge-full-match', label: 'Valid pairing', input: 'abba dog cat cat dog' },
]

// Frame phases that belong to each implementation scene.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init' || frame.phase === 'length',
  'impl-pair': frame => frame.phase === 'pair',
  'impl-conflict': frame => frame.phase === 'conflict',
  'impl-bind': frame => frame.phase === 'bind',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Split the sentence and start both maps empty. Then compare the two lengths, because a bijection needs one word per letter.',
  'impl-pair': 'Read the letter and the word at the same position. Both maps are checked against this pair before anything is recorded.',
  'impl-conflict': 'The letter or the word already has a different partner, so the function returns false at this line.',
  'impl-bind': 'Neither map disagrees, so the pair is stored in both directions for the later positions to check.',
  'impl-done': 'The loop is finished. The result is true only when no conflict was found.',
}

// Narration for every non-implementation scene.
export const SCENE_TEXT = {
  'input-output': 'The input is a pattern of lowercase letters, a space, and a sentence of words separated by single spaces. The output is true when the letters and words pair up one-to-one, and false otherwise.',
  'req-same-length': 'Each letter must own exactly one word, so the pattern and the word list need the same length. If they differ, no pairing can exist and the check stops at once.',
  'req-one-to-one': 'The pairing must work in both directions. A letter cannot point to two words, and a word cannot belong to two letters. Checking only one direction would miss half of the conflicts.',
  'edge-length-mismatch': 'Here the pattern has three letters but only two words. The length check fails before any pair is read.',
  'edge-forward-conflict': 'The letter a first maps to dog. Later, the same letter meets fish, so the forward map rejects it.',
  'edge-reverse-conflict': 'Every word here is dog. The second letter b meets dog, which already belongs to a, so the reverse map rejects it.',
  'edge-full-match': 'Both directions stay consistent all the way through, so every pair is bound and the answer is true.',
}

// Builds the authored sample trace for an edge input.
function sampleFor(text) {
  return buildTrace(parseInput(text))
}

const CELL = {
  base: { minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  done: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
}

// Pattern letters on top, the word at the same position below. The current position is highlighted.
function PairColumns({ pattern, words, current }) {
  if (pattern.length !== words.length) {
    return <p><em>Lengths differ: {pattern.length} letter(s) and {words.length} word(s).</em></p>
  }
  return <div aria-label="Pattern aligned with words" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...pattern].map((letter, index) => {
      const state = index === current ? 'current' : current !== null && index < current ? 'done' : 'kept'
      return <span key={index} style={{ ...CELL.base, ...CELL[state] }}>
        <b>{letter}</b>
        <small style={{ fontSize: '0.8em' }}>{words[index]}</small>
      </span>
    })}
  </div>
}

// Both maps as they stand at this frame.
function Maps({ forward, reverse }) {
  const fwd = Object.entries(forward)
  const rev = Object.entries(reverse)
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
    <div aria-label="Letter to word map">
      <strong>Letter → word</strong>
      <div>{fwd.length ? fwd.map(([letter, word]) => <span key={letter} style={{ marginRight: 6 }}><b>{letter}</b> → {word}</span>) : <em>empty</em>}</div>
    </div>
    <div aria-label="Word to letter map">
      <strong>Word → letter</strong>
      <div>{rev.length ? rev.map(([word, letter]) => <span key={word} style={{ marginRight: 6 }}>{word} → <b>{letter}</b></span>) : <em>empty</em>}</div>
    </div>
  </div>
}

// Draws one frame: the aligned columns, the maps, and the comparison when the frame has one.
function FrameView({ frame, pattern }) {
  return <div>
    <PairColumns pattern={pattern} words={frame.words} current={frame.index} />
    <Maps forward={frame.forward} reverse={frame.reverse} />
    {frame.compare && <p role="status">{frame.compare.left.label}: <b>{String(frame.compare.left.value)}</b> {frame.compare.op} {frame.compare.right.label}: <b>{String(frame.compare.right.value)}</b>. {frame.compare.verdict}</p>}
  </div>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <PairColumns pattern={run.input.pattern} words={run.input.words} current={null} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
    {last && <p>Final maps: {Object.keys(last.forward).length} letter(s) bound.</p>}
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = sampleFor(example.input)
  const last = sample.frames.find(frame => frame.compare) ?? sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: pattern <code>{sample.input.pattern}</code>, sentence <code>{sample.input.sentence}</code></p>
    <FrameView frame={last} pattern={sample.input.pattern} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

// Scene ids a guided tutorial should list, in order. Edge scenes come from edgeExamples.
export const SCENE_IDS = [
  'input-output', 'req-same-length', 'req-one-to-one',
  'impl-start', 'impl-pair', 'impl-bind', 'impl-conflict', 'impl-done',
  ...edgeExamples.map(item => item.sceneId),
]

// Returns the narrated steps for one scene. Implementation scenes return one step per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const edge = edgeExamples.find(item => item.sceneId === scene.id)
  const frame = edge ? sampleFor(edge.input).frames.find(item => item.compare) : null
  return [{ title: scene.title, narration: text, frame }]
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const steps = getLearningSteps({ scene, run })
    if (!steps.length) return <p>{IMPLEMENTATION_TEXT[id]}</p>
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <ol>{steps.map((step, index) => <li key={index}>
        <p>{step.frame.why}</p>
        <FrameView frame={step.frame} pattern={run.input.pattern} />
      </li>)}</ol>
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-same-length') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairColumns pattern={run.input.pattern} words={run.input.words} current={null} />
  </>

  if (id === 'req-one-to-one') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={{ id: 'edge-reverse-conflict' }} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
