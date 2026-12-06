// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { Fragment } from 'react'

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  hidden: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  pending: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed' },
}

// Scene text is written for this visualizer. Each frame-based scene adds the frame's own values below it.
const SCENE_TEXT = {
  'input-output': 'The input is one string. The output is every way to cut it into consecutive pieces so that each piece reads the same forwards and backwards.',
  'expected-answer': 'The answer is the list of all complete splits. Each split is a list of pieces that join back to the original string in order.',
  'req-piece-reads-same': 'A piece counts only when its letters match its reverse. The two examples below use the same check.',
  'intuition-start-index': 'The search keeps a start index. Every index before the end of the string is a place where the next piece can begin.',
  'intuition-try-every-end': 'From the start index, every possible end is tried. Each end gives one candidate piece, from the start up to that end.',
  'intuition-check-reverse': 'The candidate is compared with its reverse. Only a candidate that matches its reverse may become a piece.',
  'intuition-branch-suffix': 'A valid piece is added to the path, and the search continues on the rest of the string.',
  'intuition-undo-choice': 'When the recursive call returns, the piece is removed from the path so the next candidate can be tried.',
  'record-complete-partition': 'When the start index reaches the end of the string, the current path is one complete split and is stored.',
  'done-result': 'The search has tried every split. The stored splits are the result.',
}

const FRAME_TESTS = {
  'intuition-start-index': f => f.phase === 'inspect' && f.activeLine === 4,
  'intuition-try-every-end': f => f.phase === 'inspect' && f.activeLine === 8,
  'intuition-check-reverse': f => f.phase === 'validate',
  'intuition-branch-suffix': f => f.phase === 'branch',
  'intuition-undo-choice': f => f.phase === 'backtrack' && f.activeLine === 10,
  'record-complete-partition': f => f.phase === 'complete',
  'done-result': f => f.phase === 'done',
}

// One cell per letter of the string. Cut markers show where each piece of the current path ends.
function Board({ label, s, stateOf, captionOf = () => '', cuts = [] }) {
  const boundaries = new Set(cuts)
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {[...s].map((letter, i) => <Fragment key={i}>
      {i > 0 && boundaries.has(i) && <span aria-hidden="true" style={{ fontWeight: 700, padding: '0 2px' }}>|</span>}
      <span style={{ ...CELL_STYLE.base, ...CELL_STYLE[stateOf(i)] }}>
        <span>{letter}</span>
        {captionOf(i) && <small style={{ fontSize: '0.7em' }}>{captionOf(i)}</small>}
      </span>
    </Fragment>)}
  </div>
}

// The pieces of the current path, in order. An empty path means no piece has been chosen yet.
function PieceChips({ pieces, label }) {
  if (!pieces.length) return <small>{label}: no pieces yet</small>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>{label}:</span>
    {pieces.map((piece, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{piece}</span>)}
  </div>
}

// The candidate's letters next to its reverse, with the verdict the code reaches.
function ReverseCheck({ candidate, same }) {
  const reversed = [...candidate].reverse().join('')
  const cells = letters => [...letters].map((letter, i) => <span key={i} style={{ ...CELL_STYLE.base, ...(same ? CELL_STYLE.pair : CELL_STYLE.kept) }}>{letter}</span>)
  return <div aria-label="Candidate and reverse" style={{ display: 'grid', gap: 4, margin: '8px 0', justifyItems: 'start' }}>
    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}><span>Candidate</span>{cells(candidate)}</div>
    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}><span>Reversed</span>{cells(reversed)}</div>
    <output>{candidate} {same ? '=' : '≠'} {reversed}</output>
  </div>
}

// Shows the same check on two of the author's own words, without using a run.
function ReverseDemo() {
  return <>
    <ReverseCheck candidate="level" same />
    <ReverseCheck candidate="lever" same={false} />
  </>
}

// Frames of one filtered scene, each with its message and the picture for that frame.
function FrameList({ run, scene, render }) {
  const frames = run.frames.filter(FRAME_TESTS[scene.id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {render(frame)}
  </li>)}</ol>
}

function renderFrame(sceneId, frame) {
  const s = frame.s
  switch (sceneId) {
    case 'intuition-start-index':
      return <Board label="Start index" s={s} cuts={frame.cuts}
        stateOf={i => i === frame.start ? 'pair' : i < frame.start ? 'hidden' : 'kept'}
        captionOf={i => i === frame.start ? 'start' : ''} />
    case 'intuition-try-every-end':
      return <>
        <Board label="Candidate range" s={s} cuts={frame.cuts}
          stateOf={i => i >= frame.start && i < frame.end ? 'pair' : 'kept'}
          captionOf={i => i === frame.start ? 'start' : i === frame.end - 1 ? 'end' : ''} />
        <PieceChips pieces={frame.path} label="Path so far" />
      </>
    case 'intuition-check-reverse':
      return <>
        <ReverseCheck candidate={frame.candidate} same={frame.isPalindrome} />
        <p>{frame.isPalindrome ? 'The piece is kept and the search may go on from its end.' : 'The piece is rejected, so this end is skipped.'}</p>
      </>
    case 'intuition-branch-suffix':
      return <>
        <Board label="Path and remaining suffix" s={s} cuts={frame.cuts}
          stateOf={i => i < frame.end ? 'kept' : 'pending'}
          captionOf={i => i === frame.end ? 'next' : ''} />
        <PieceChips pieces={frame.path} label="Path" />
      </>
    case 'intuition-undo-choice':
      return <>
        <PieceChips pieces={frame.path} label="Path restored" />
        <p>The loop resumes with the next end after {frame.candidate}.</p>
      </>
    case 'record-complete-partition':
      return <PieceChips pieces={frame.path} label="Stored split" />
    case 'done-result':
      return <p>{frame.partitions.length} split{frame.partitions.length === 1 ? '' : 's'} stored.</p>
    default:
      return null
  }
}

function Outcome({ run }) {
  return <>
    <Board label="Input letters" s={run.input.s} stateOf={() => 'kept'} />
    <p>Result for the current input: <output>{run.result.length ? run.result.map(p => p.join(' + ')).join(' ; ') : 'no split found'}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FRAME_TESTS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} scene={scene} render={frame => renderFrame(id, frame)} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-piece-reads-same') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ReverseDemo />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Each frame-based scene produces one step per matching frame, narrated with the frame's own reason.
// Other scenes produce one step with their fixed text.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const test = FRAME_TESTS[scene.id]
  if (test) {
    return run.frames.filter(test).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why ?? frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
