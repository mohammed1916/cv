// Guided-story scenes for Stickers to Spell Word. Every picture is drawn from a frame of buildTrace,
// so the remaining letter counts, the sticker applied and the stickers used match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are minimising' },
  { id: 'intuition-counts', title: 'A state is the letters still owed' },
  { id: 'build-start', title: 'Start from the full letter counts' },
  { id: 'build-apply', title: 'Apply one sticker to a state' },
  { id: 'done', title: 'First all-zero state is the answer' },
  { id: 'edge-impossible', title: 'A letter no sticker carries' },
  { id: 'edge-repeat', title: 'Reusing the same sticker' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We have a few kinds of sticker, each printed with a word, and an unlimited supply of every kind. Letters can be cut out of stickers and rearranged. We want the smallest number of stickers whose letters together cover every letter of the target word, counting repeats, or -1 if no amount of stickers can do it.',
  'intuition-counts': 'Reason first: the order in which stickers are used does not matter, only how many of each target letter are still missing. So a state is a small vector of remaining counts. Applying a sticker lowers each count by what that sticker supplies (never below zero; extra letters are simply wasted). A breadth-first search explores states in order of stickers used, so the first state with every count at zero is reached with the fewest stickers.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-impossible': { input: { stickers: ['moon', 'tree'], target: 'mire' }, answer: -1 },
  'edge-repeat': { input: { stickers: ['ab'], target: 'aab' }, answer: 2 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const describe = (letters, counts) => letters.map((ch, i) => `${ch}×${counts[i]}`).join(', ')

function startNarration(frame) {
  return `The search begins with nothing covered: we still owe ${describe(frame.letters, frame.remaining)}. This state costs 0 stickers and is the only entry in the queue.`
}

function applyNarration(frame) {
  const parts = []
  const gave = frame.letters.filter((_, j) => frame.supplied?.[j] > 0).map(ch => {
    const j = frame.letters.indexOf(ch)
    return `${frame.supplied[j]} ${ch}`
  })
  if (frame.before) parts.push(`From the state owing ${describe(frame.letters, frame.before)}, sticker "${frame.sticker}" supplies ${gave.join(', ') || 'nothing useful'}.`)
  else parts.push(`Sticker "${frame.sticker}" is applied.`)
  if (frame.stickerCounts && frame.before && frame.stickerCounts.some((c, j) => c > frame.before[j])) parts.push('Some of its letters exceed what is still owed, so the surplus is wasted.')
  parts.push(`The new state owes ${describe(frame.letters, frame.remaining)}. It has not been seen before, so it is recorded at ${frame.used.length} sticker(s): ${frame.used.join(', ')}.`)
  if (frame.remaining.every(n => n === 0)) parts.push('Every count is zero, so the target is fully covered.')
  else parts.push('It joins the back of the queue to be expanded once the current level is finished.')
  return parts.join(' ')
}

function doneNarration(frame) {
  if (frame.result === -1) return 'The queue emptied without any state reaching all zeros. Some needed letter never appears on any sticker, or no combination covers it, so the answer is -1.'
  return `All counts are zero after ${frame.result} sticker(s): ${frame.used.join(', ')}. Because breadth-first search finishes every state with fewer stickers before trying more, no smaller set exists, so ${frame.result} is returned.`
}

function narrate(frame) {
  if (frame.phase === 'start') return startNarration(frame)
  if (frame.phase === 'apply') return applyNarration(frame)
  return doneNarration(frame)
}

function beats(frames, title) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beats(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'build-start') return beats(frames.filter(f => f.phase === 'start'), title)
  if (id === 'build-apply') return beats(frames.filter(f => f.phase === 'apply'), title)
  if (id === 'done') return beats(frames.filter(f => f.phase === 'done'), title)
  // Unknown scene id: show the whole search so the scene is never empty.
  return beats(frames, title)
}

function CountBars({ letters, counts, before, label }) {
  return <div role="group" aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '4px 0' }}>
    {letters.map((ch, i) => {
      const zero = counts[i] === 0
      const dropped = before && before[i] > counts[i]
      return <div key={ch} style={{
        minWidth: 44, padding: '4px 6px', textAlign: 'center', borderRadius: 6,
        border: `2px solid ${dropped ? 'var(--primary, #b91c1c)' : 'currentColor'}`,
        background: zero ? '#2e7d32' : 'transparent', color: zero ? '#fff' : 'inherit',
      }}>
        <div style={{ fontWeight: 700 }}>{ch}</div>
        <div>{before && dropped ? `${before[i]} → ${counts[i]}` : counts[i]}</div>
      </div>
    })}
  </div>
}

function BeatView({ beat }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    {frame.phase === 'apply' && <p>Sticker: <code>{frame.sticker}</code>{frame.level ? ` (level ${frame.level})` : ''}</p>}
    <CountBars letters={frame.letters} counts={frame.remaining} before={frame.before} label="Letters still owed" />
    <p>Stickers used: <output>{frame.used.length ? frame.used.join(', ') : 'none'}</output>{frame.phase === 'done' ? <> | Result: <output>{frame.result}</output></> : null}</p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const list = getLearningSteps({ scene, run })
  if (!list.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = list.filter(beat => beat.frame)
  if (!pictured.length) return <>{list.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  const source = list[0].run ?? run
  return <>
    <h3>{list[0].title}</h3>
    {list[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    {source?.input && <p>Stickers: {source.input.stickers.map(s => `"${s}"`).join(', ')}; target: "{source.input.target}"</p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}
