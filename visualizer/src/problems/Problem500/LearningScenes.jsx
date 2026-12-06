// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { KEYBOARD_ROWS, buildTrace, parseInput } from './algorithm'

export const SCENE_TEXT = {
  'input-output': 'The input is a list of words. The output is the words that can be typed using letters from one keyboard row only. Letter case does not matter, so "Type" and "type" are judged the same way.',
  'keyboard-rows': 'A QWERTY keyboard has three letter rows. The method stores each row as a set of letters, then asks whether some row contains every letter of a word.',
  'read-word': 'The outer loop takes one word at a time. The word is lowercased first, so each letter can be compared with the lowercase letters in the rows.',
  'letter-test': 'For the row being tried, each letter is looked up in that row. While every letter is found, the check keeps going on the same row.',
  'row-miss': 'When one letter is missing from the row being tried, that row cannot hold the whole word. The letter loop stops and the next row is tried.',
  'word-kept': 'Every letter of the word was found in one row. One row is enough, so the row loop stops and the word is added to the result.',
  'word-skipped': 'All three rows were tried and each one missed a letter. No single row holds the word, so it is not added to the result.',
  'done': 'After every word has been checked, the result holds the kept words in the same order they were given.',
  'edge-empty': 'An empty list has no words, so the outer loop never runs and the result is an empty list.',
  'edge-single': 'A single letter lies on some row, so the one-letter word is kept. This shows that a one-letter word never needs more than one check.',
  'edge-mixed-case': 'The word "TyPe" is lowercased to "type" and all its letters sit on row 1, while "ab" spans two rows and is skipped. Case changes nothing about which row a letter belongs to.',
}

const ROW_COLORS = ['#067db1', '#7e56f8', '#a36907']

// Matches the frame-level filters used by getLearningSteps.
const FILTERS = {
  'input-output': () => false,
  'keyboard-rows': () => false,
  'read-word': frame => frame.phase === 'check_word',
  'letter-test': frame => frame.phase === 'check_letter' && frame.letterOk === true,
  'row-miss': frame => frame.phase === 'check_letter' && frame.letterOk === false,
  'word-kept': frame => frame.phase === 'found',
  'word-skipped': frame => frame.phase === 'reject',
  'done': frame => frame.phase === 'done',
}

// Authored inputs for edge scenes. They are our own examples, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-empty', label: 'Empty list', input: '[]' },
  { sceneId: 'edge-single', label: 'One letter', input: '["a"]' },
  { sceneId: 'edge-mixed-case', label: 'Mixed case, one row and two rows', input: '["TyPe","ab"]' },
]

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export function getLearningSteps({ scene, run }) {
  const edge = edgeExamples.find(item => item.sceneId === scene.id)
  if (edge) {
    const sample = traceFor(edge.input)
    return sample.frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const filter = FILTERS[scene.id]
  if (!filter) return [{ title: scene.title, narration: text }]
  const frames = run.frames.filter(filter)
  if (!frames.length) return [{ title: scene.title, narration: `${text} This step does not run for the current input.` }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.why}`, frame }))
}

// The three rows, with the row being tried outlined and the letter being tested highlighted.
function KeyboardRows({ rowIndex = -1, letter = null }) {
  return <div aria-label="Keyboard rows" style={{ display: 'grid', gap: 4, margin: '8px 0' }}>
    {KEYBOARD_ROWS.map((row, index) => {
      const testing = index === rowIndex
      return <div key={row} style={{ display: 'flex', gap: 3, alignItems: 'center', padding: 4, borderRadius: 6, border: `2px solid ${testing ? ROW_COLORS[index] : 'var(--border)'}` }}>
        <span style={{ width: 62, fontWeight: 700, color: ROW_COLORS[index] }}>Row {index + 1}</span>
        {[...row].map(key => <span key={key} style={{
          width: 22, textAlign: 'center', fontFamily: 'monospace', borderRadius: 4,
          background: testing && key === letter ? 'var(--primary)' : 'var(--surface)',
          color: testing && key === letter ? 'var(--on-primary, #fff)' : 'var(--text)',
          fontWeight: testing && key === letter ? 700 : 400,
        }}>{key}</span>)}
      </div>
    })}
  </div>
}

// The word, letter by letter, with the letter being tested marked as on the row or missing from it.
function WordLetters({ word, activeIndex = -1, ok = null }) {
  return <div aria-label={`Letters of ${word}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {[...word].map((letter, index) => {
      const state = index === activeIndex ? (ok ? 'ok' : 'miss') : 'idle'
      const colours = {
        ok: { background: '#dcfce7', borderColor: '#22c55e', color: '#166534' },
        miss: { background: '#fee2e2', borderColor: '#dc2626', color: '#991b1b' },
        idle: { background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' },
      }[state]
      return <span key={index} style={{ padding: '6px 10px', border: '1px solid', borderRadius: 4, fontFamily: 'monospace', fontWeight: 700, ...colours }}>{letter}</span>
    })}
  </div>
}

// The verdict of every word so far, taken from the frame, so seeking backward is correct.
function Verdicts({ words, frame }) {
  return <div aria-label="Word verdicts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    {words.map((word, index) => {
      const verdict = frame.verdicts[index]
      const current = frame.wordIndex === index
      return <span key={index} style={{
        padding: '4px 8px', borderRadius: 4, border: `${current ? 2 : 1}px solid ${verdict === 'accepted' ? '#22c55e' : 'var(--border)'}`,
        fontFamily: 'monospace', fontSize: 12,
        textDecoration: verdict === 'rejected' ? 'line-through' : 'none',
        background: verdict === 'accepted' ? '#dcfce7' : 'var(--surface)',
        color: verdict === 'accepted' ? '#166534' : 'var(--text)',
      }}>{word}: {verdict}</span>
    })}
  </div>
}

function FrameView({ frame, words }) {
  const showWord = frame.word !== null
  return <li>
    <p>{frame.message}</p>
    {frame.phase === 'check_letter' && <KeyboardRows rowIndex={frame.rowIndex} letter={frame.lower[frame.letterIndex]} />}
    {(frame.phase === 'found' || frame.phase === 'reject') && <KeyboardRows rowIndex={frame.rowIndex ?? -1} />}
    {showWord && <WordLetters word={frame.word} activeIndex={frame.phase === 'check_letter' ? frame.letterIndex : -1} ok={frame.letterOk} />}
    {frame.compare && <p><small>{frame.compare.left.label} {frame.compare.op} {frame.compare.right.label}: {frame.compare.verdict}</small></p>}
    <Verdicts words={words} frame={frame} />
    <p>Result so far: <output>{frame.result.length ? frame.result.join(', ') : 'empty list'}</output></p>
  </li>
}

// Each edge scene runs its own authored input so the case is visible even when the current input does not use it.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  const sample = traceFor(example.input)
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: <code>{example.input}</code></p>
    {sample.input.length === 0
      ? <p>The list is empty, so there are no rows to test.</p>
      : <ol>{sample.frames.filter(frame => frame.phase !== 'init').map((frame, index) => <FrameView key={index} frame={frame} words={sample.input} />)}</ol>}
    <p>Result for this example: <output>{last.result.length ? last.result.join(', ') : 'empty list'}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (edgeExamples.some(item => item.sceneId === id)) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'keyboard-rows') return <>
    <p>{SCENE_TEXT[id]}</p>
    <KeyboardRows />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <p>Words for the current input: <output>{run.input.length ? run.input.join(', ') : 'none'}</output>, result: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>}
  </>

  const frames = run ? run.frames.filter(FILTERS[id] ?? (() => false)) : []
  if (!FILTERS[id] || !run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>
  if (!frames.length) return <>
    <p>{SCENE_TEXT[id]}</p>
    <p><em>This step does not run for the current input.</em></p>
  </>
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{frames.map((frame, index) => <FrameView key={index} frame={frame} words={run.input} />)}</ol>
  </>
}
