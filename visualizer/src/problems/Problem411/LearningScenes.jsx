// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene ids for the guided story. Wire these into storyGuide.guidedTutorial when it is added.
export const LEARNING_SCENES = [
  { id: 'req-pieces', title: 'Letters and run lengths' },
  { id: 'req-unique', title: 'When an abbreviation is unique' },
  { id: 'edge-single', title: 'A one-letter word' },
  { id: 'impl-start', title: 'Start the search' },
  { id: 'impl-choose', title: 'Choose the next piece' },
  { id: 'impl-prune', title: 'Cut a branch' },
  { id: 'impl-check', title: 'Test a finished candidate' },
  { id: 'impl-best', title: 'Keep a new best' },
  { id: 'impl-done', title: 'Read the answer' },
]

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-choose': frame => frame.phase === 'choose',
  'impl-prune': frame => frame.phase === 'prune',
  'impl-check': frame => frame.phase === 'candidate' || frame.phase === 'match',
  'impl-best': frame => frame.phase === 'found',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start at position 0 with no pieces. Nothing is best yet, so no branch can be cut.',
  'impl-choose': 'Each choice either keeps the letter at this position or replaces the next several letters by their count. A count is never placed right after another count.',
  'impl-prune': 'If the pieces so far are already at least as long as the best answer, the branch returns at once, because finishing it cannot make the answer shorter.',
  'impl-check': 'A finished candidate is compared with each dictionary word. It is rejected as soon as one same-length word agrees with every kept letter.',
  'impl-best': 'A candidate that no dictionary word matches becomes the best answer. The search only reaches it while it is shorter than the best.',
  'impl-done': 'Every choice has been explored or cut. The best candidate is the answer.',
}

const SCENE_TEXT = {
  'req-pieces': 'Each position of the word is either kept as its letter or covered by a run. A run is written as its length, so "3" stands for three letters. Two counts never sit side by side, because "33" would read as one number.',
  'req-unique': 'An abbreviation is valid only when it is unique: no dictionary word of the same length agrees with it at every kept letter. Covered positions say nothing about their letters, so they agree with any letter.',
}

// Authored sample for the one-letter scene. It is not a statement example.
const SINGLE = buildTrace(parseInput('x\ny'))

// Only the first kept letter is measured against the dictionary. The later digit candidate ties the best and is cut.
function singleText() {
  return `A one-letter word has two abbreviations: the letter itself and the digit "1". With the dictionary word "y", the letter "x" is unique, so it becomes the best answer with length 1. The digit "1" also has length 1, so it is cut as not shorter. The answer is "${SINGLE.result}".`
}

// The word as cells: kept letters, runs (covering several letters), and letters still to decide.
function pieceCells(word, pieces, focus) {
  const cells = []
  let position = 0
  for (const piece of pieces) {
    if (/^[0-9]+$/.test(piece)) {
      cells.push({ text: piece, state: 'run', caption: `covers ${piece}` })
      position += Number(piece)
    } else {
      cells.push({ text: piece, state: 'kept', caption: '' })
      position += 1
    }
  }
  for (let k = position; k < word.length; k++) {
    const inFocus = focus.has(k)
    cells.push({ text: word[k], state: inFocus ? 'focus' : 'pending', caption: inFocus ? 'now' : '' })
  }
  return cells
}

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  run: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  focus: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  pending: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

function Strip({ label, cells }) {
  if (!cells.length) return <p><em>nothing is chosen yet</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{ ...CELL_STYLE.base, ...CELL_STYLE[cell.state] }}>
      <span>{cell.text}</span>
      {cell.caption && <small style={{ fontSize: '0.7em' }}>{cell.caption}</small>}
    </span>)}
  </div>
}

// The letters a choice covers: one letter for a kept letter, or a whole run.
function focusFor(frame) {
  const span = frame.run ?? 1
  return new Set(Array.from({ length: span }, (_, k) => frame.i + k))
}

function DictionaryList({ word, dictionary, frame }) {
  return <ul aria-label="Dictionary words" style={{ listStyle: 'none', margin: '8px 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
    {dictionary.map((entry, index) => {
      const active = frame.phase === 'match' && frame.dictIndex === index
      const checked = frame.phase === 'match' && index < frame.dictIndex
      const sameLength = entry.length === word.length
      let note = 'waiting'
      if (!sameLength) note = 'different length, cannot match'
      else if (active) note = frame.conflict ? 'agrees with every kept letter: blocked' : 'disagrees somewhere: not a conflict'
      else if (checked) note = 'checked'
      return <li key={`${index}-${entry}`} style={{
        display: 'flex', gap: 10, alignItems: 'center', padding: '4px 8px', fontSize: 12, borderRadius: 4,
        border: `1px solid ${active && frame.conflict ? '#dc2626' : active ? '#7c3aed' : 'var(--border)'}`,
        background: active && frame.conflict ? '#fee2e2' : active ? '#ede9fe' : 'var(--surface)',
        color: active && frame.conflict ? '#991b1b' : 'var(--text)',
      }}>
        <code style={{ fontWeight: 700, minWidth: 70 }}>{entry}</code>
        <span>{note}</span>
      </li>
    })}
  </ul>
}

// One frame of the search, with the word, the pieces so far, and what this step compares.
function StepVisual({ run, frame }) {
  const word = run.input.word
  const dictionary = run.input.dictionary
  const checking = frame.phase === 'candidate' || frame.phase === 'match' || frame.phase === 'found' || frame.phase === 'done'
  const focus = frame.phase === 'choose' ? focusFor(frame) : new Set()
  const cells = checking ? [...frame.pieces].map(text => ({ text, state: /^[0-9]+$/.test(text) ? 'run' : 'kept', caption: '' })) : pieceCells(word, frame.pieces, focus)
  return <>
    <Strip label="Word pieces" cells={cells} />
    <p><small>Candidate: <output>{frame.candidate ?? '—'}</output> · Best so far: <output>{frame.best ?? 'none yet'}</output></small></p>
    {frame.phase === 'prune' && frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} is {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}. {frame.compare.verdict}</p>}
    {frame.phase === 'choose' && frame.run && <p>Replacing the next <output>{frame.run}</output> letters by "{frame.run}" covers the highlighted positions.</p>}
    {(frame.phase === 'candidate' || frame.phase === 'match') && <DictionaryList word={word} dictionary={dictionary} frame={frame} />}
    {frame.phase === 'candidate' && dictionary.length === 0 && <p><small>The dictionary is empty, so no word can block this candidate.</small></p>}
  </>
}

function EdgeSingle() {
  return <>
    <p>{singleText()}</p>
    <Strip label="Sample pieces" cells={[{ text: SINGLE.result, state: 'kept', caption: 'best' }]} />
  </>
}

// Each beat from getLearningSteps carries its frame, so the picture follows the same trace as the walkthrough.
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
  if (scene.id === 'edge-single') return [{ title: scene.title, narration: singleText() }]
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Shows the pieces for the requirement wording: a letter, a run of three letters, and a letter.
function PiecesExample() {
  return <>
    <p>{SCENE_TEXT['req-pieces']}</p>
    <Strip label="Example pieces for stone" cells={[
      { text: 's', state: 'kept', caption: '' },
      { text: '3', state: 'run', caption: 'covers t o n' },
      { text: 'e', state: 'kept', caption: '' },
    ]} />
  </>
}

// Shows why a complete candidate can be blocked: the kept letters of c2e agree with cafe.
function UniqueExample() {
  return <>
    <p>{SCENE_TEXT['req-unique']}</p>
    <Strip label="Example candidate c2e for cake" cells={[
      { text: 'c', state: 'kept', caption: 'kept' },
      { text: '2', state: 'run', caption: 'covers a k' },
      { text: 'e', state: 'kept', caption: 'kept' },
    ]} />
    <p>Against the word "cafe", the kept letters c and e match, and the two covered positions can be anything, so "cafe" also fits "c2e". The candidate is blocked.</p>
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  if (scene.id === 'req-pieces') return <PiecesExample />
  if (scene.id === 'req-unique') return <UniqueExample />
  if (scene.id === 'edge-single') return <EdgeSingle />
  if (scene.id in IMPLEMENTATION_FILTERS) {
    if (!beat?.frame || !run) return <p>{IMPLEMENTATION_TEXT[scene.id]}</p>
    return <StepVisual run={run} frame={beat.frame} />
  }
  return <p>{SCENE_TEXT[scene.id] ?? ''}</p>
}
