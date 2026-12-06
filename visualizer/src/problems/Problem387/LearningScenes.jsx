// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Each implementation scene shows the frames for one kind of decision in the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-count': frame => frame.phase === 'count',
  'impl-check': frame => frame.phase === 'search',
  'impl-found': frame => frame.phase === 'found',
  'impl-done': frame => frame.phase === 'complete',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty count table, because no letter has been read yet.',
  'impl-count': 'Each letter adds one to its own count in a single pass over the string. Every total is complete before the scan begins.',
  'impl-check': 'The scan goes left to right and reads the total count of the letter at each index. A letter is unique only when its total is exactly 1.',
  'impl-found': 'The first letter whose total is 1 is the answer, so the loop returns its index and stops.',
  'impl-done': 'The scan has finished without a letter of count 1, so every letter repeats and the function returns -1.',
}

// Authored sample inputs for the intuition and edge scenes. These are our own strings, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-single-letter', label: 'One letter', input: 'q' },
  { sceneId: 'edge-all-repeat', label: 'Every letter repeats', input: 'aabbcc' },
  { sceneId: 'edge-late-unique', label: 'Unique letter at the end', input: 'aabbcd' },
]

export const SCENE_TEXT = {
  'intuition-count-first': 'A letter can only be unique if no copy of it appears later, so the total count must be known before judging any letter. Counting first makes each judgement a single lookup. The scan then reads those totals from the left.',
  'edge-single-letter': 'With one letter, its count is 1 at index 0, so the answer is 0. This checks that the scan does not need a second letter to decide.',
  'edge-all-repeat': 'In this sample every letter appears twice, so no count equals 1. The scan visits every index and then returns -1, which is a valid answer rather than an error.',
  'edge-late-unique': 'Here the first two letters repeat and the unique letter sits at the end. The scan skips repeated letters and only stops when it reaches a count of 1.',
}

function Tiles({ run, step, scanIndex }) {
  const s = run.input
  return <div aria-label="Letters with counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...s].map((ch, k) => {
      const current = k === scanIndex
      const found = step.phase === 'found' && k === step.result
      return <span key={k} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 32, fontFamily: 'monospace',
        padding: '4px 6px', borderRadius: 6, border: current || found ? '2px solid var(--primary)' : '1px solid var(--border)',
        background: found ? 'var(--primary)' : 'var(--surface)', color: found ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: step.phase === 'search' && k < scanIndex ? 0.45 : 1,
      }}>
        <span style={{ fontWeight: 700 }}>{ch}</span>
        <small>{step.counts[ch] ?? 0}</small>
      </span>
    })}
  </div>
}

function CountTable({ counts }) {
  const letters = Object.keys(counts).sort()
  if (!letters.length) return <p><em>The count table is empty.</em></p>
  return <div aria-label="Count table" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {letters.map(key => <span key={key} style={{ fontFamily: 'monospace', padding: '2px 8px', borderRadius: 4, border: counts[key] === 1 ? '2px solid var(--primary)' : '1px solid var(--border)' }}>
      '{key}': {counts[key]}
    </span>)}
  </div>
}

function Frames({ run, filter, text }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{text}</p>
    <p>{frame.message}</p>
    <Tiles run={run} step={frame} scanIndex={frame.index} />
    <CountTable counts={frame.counts} />
    {frame.compare && <p>
      {frame.compare.left.label} = {frame.compare.left.value}; {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
  </li>)}</ol>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION_FILTERS[id]) {
    return <Frames run={run} filter={IMPLEMENTATION_FILTERS[id]} text={IMPLEMENTATION_TEXT[id]} />
  }
  if (id === 'intuition-count-first') {
    return <p>{SCENE_TEXT[id]}</p>
  }
  const example = edgeExamples.find(item => item.sceneId === id)
  if (example) {
    const sample = buildTrace(parseInput(example.input))
    return <>
      <p>{SCENE_TEXT[id]} <em>Example: {example.label}.</em></p>
      <Frames run={sample} filter={frame => frame.phase === 'search' || frame.phase === 'found'} text="Scan step for this sample." />
    </>
  }
  return null
}
