// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids match the phase ids in algorithm.js, so each scene shows the frames of one phase.
import { phases } from './algorithm'

const CELL = {
  minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 5px', borderRadius: 6,
  border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
}

const STATE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  space: { background: 'var(--surface)', color: 'var(--text-muted)' },
  word: { background: '#fef3c7', color: '#0f172a', borderColor: '#f59e0b' },
  pointer: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The characters of the input, with i and j marked and the word between them highlighted.
function CharStrip({ text, frame }) {
  const { i, j } = frame
  const cells = [...text].map((char, k) => {
    const role = k === i ? 'i' : k === j ? 'j' : ''
    const inWord = i >= 0 && j > i && k >= i && k < j
    const state = role ? 'pointer' : inWord ? 'word' : char === ' ' ? 'space' : 'plain'
    return <span key={k} style={{ ...CELL, ...STATE[state] }}>
      <small>{role}</small>
      <span>{char === ' ' ? '␣' : char}</span>
      <small style={{ fontSize: '0.7em' }}>{k}</small>
    </span>
  })
  if (i >= text.length || j >= text.length) {
    const role = i >= text.length ? 'i' : j >= text.length ? 'j' : ''
    cells.push(<span key="end" style={{ ...CELL, ...STATE.pointer }}>
      <small>{role}</small>
      <span>end</span>
    </span>)
  }
  return <div aria-label="Characters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>{cells}</div>
}

// The saved words, in the order they sit in the list. The active word is highlighted.
function WordList({ label, words, activeIndex = -1 }) {
  if (!words.length) return <small>no words saved yet</small>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    <span>{label}:</span>
    {words.map((word, index) => <span key={index} style={{ ...CELL, ...(index === activeIndex ? STATE.pointer : STATE.plain) }}>
      <span>{word}</span>
      <small style={{ fontSize: '0.7em' }}>{index}</small>
    </span>)}
  </div>
}

// Shows the comparison the frame makes with a space, when it makes one.
function Compare({ compare }) {
  if (!compare) return null
  return <p>
    <code>{compare.left.label} = {compare.left.value === ' ' ? 'space' : compare.left.value}</code>
    {' '}is compared with{' '}
    <code>{compare.right.label}</code> using <code>{compare.op}</code>. {compare.verdict}
  </p>
}

// One row per frame of this phase. Each row keeps the frame's own message, pointers and reason.
function FrameList({ text, frames }) {
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <CharStrip text={text} frame={frame} />
    <Compare compare={frame.compare} />
    {frame.words.length > 0 && <WordList label="Words so far" words={frame.words} activeIndex={frame.phase === 'append' ? frame.words.length - 1 : -1} />}
    <p>{frame.why}</p>
  </li>)}</ol>
}

// Reverse, join and done work on the finished word list, not on the characters.
function FinalFrames({ run, frames }) {
  const lastAppend = run.frames.filter(frame => frame.phase === 'append').at(-1)
  const beforeReverse = lastAppend ? lastAppend.words : []
  const reversed = frames[0]?.words ?? []
  return <>
    {frames.map((frame, index) => <p key={index}>{frame.message}</p>)}
    {frames.some(frame => frame.phase === 'reverse') && <>
      <WordList label="Before reverse" words={beforeReverse} />
      <WordList label="After reverse" words={reversed} />
    </>}
    {frames.some(frame => frame.phase === 'join' || frame.phase === 'done') && <p>
      Result for the current input: <output>{run.result === '' ? 'empty string' : run.result}</output>
    </p>}
    {frames.map((frame, index) => <p key={`why-${index}`}>{frame.why}</p>)}
  </>
}

// Each scene reads the frames of its own phase from the run. Frames for other phases are never shown here.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  const phase = phases.find(item => item.id === scene.id)
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const lead = <p>{phase?.description ?? scene.title}</p>

  if (scene.id === 'reverse' || scene.id === 'join' || scene.id === 'done') {
    return <>
      {lead}
      <FinalFrames run={run} frames={frames} />
    </>
  }

  return <>
    {lead}
    <FrameList text={run.input} frames={frames} />
  </>
}
