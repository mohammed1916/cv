// Guided-story scenes for Top K Frequent Words. Every picture is drawn from a frame of buildTrace,
// so the word being read, the tally table, the ranking and the chosen prefix match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. The phase ids match index.jsx (start, count, sort, done); 'inspect' and 'update' from
// storyGuide.json are accepted as aliases for the counting and ranking steps.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are choosing' },
  { id: 'intuition-two-keys', title: 'Why the ranking needs two keys' },
  { id: 'start', title: 'Start with an empty tally' },
  { id: 'count', title: 'Tally one word at a time' },
  { id: 'sort', title: 'Rank by count, then by spelling' },
  { id: 'done', title: 'Keep the first k' },
  { id: 'edge-all-tied', title: 'Every word appears equally often' },
  { id: 'edge-single', title: 'Only one distinct word' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))
const ALIASES = { inspect: 'count', update: 'sort' }

const TEXT = {
  'problem-goal': 'We are handed a list of lowercase words and a number k. The task is to report the k words that show up most often, listed from most to least frequent. When two words show up the same number of times, the one that comes earlier in dictionary order goes first.',
  'intuition-two-keys': 'Reason first: frequency alone cannot order the list, because several words may share a count. Adding spelling as a second key makes every pair of distinct words comparable, so the ranking is a single fixed order and its first k entries are exactly the answer.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-all-tied': { input: { words: ['plum', 'kiwi', 'fig', 'kiwi', 'plum', 'fig'], k: 2 }, answer: ['fig', 'kiwi'] },
  'edge-single': { input: { words: ['echo', 'echo', 'echo'], k: 1 }, answer: ['echo'] },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function startNarration(frame, run) {
  const total = run?.input?.words?.length
  return `The tally begins empty. ${total ? `All ${total} word(s) will be read once each before any ranking happens, ` : 'Every word will be read once before any ranking happens, '}because a word near the end of the list could still overtake an earlier leader.`
}

function countNarration(frame, run) {
  const entry = frame.entries.find(e => e.word === frame.word)
  const total = run?.input?.words?.length
  const position = Number.isInteger(frame.index) ? `Word ${frame.index + 1}${total ? ` of ${total}` : ''} is "${frame.word}". ` : ''
  const fresh = entry?.count === 1 ? 'It has not been seen before, so it gets a new row with count 1.' : `It already has a row, so its count goes up to ${entry?.count}.`
  return `${position}${fresh} The table now holds ${frame.entries.length} distinct word(s). Nothing is ranked yet.`
}

function sortNarration(frame) {
  const groups = new Map()
  for (const e of frame.entries) groups.set(e.count, [...(groups.get(e.count) ?? []), e.word])
  const ties = [...groups.entries()].filter(([, ws]) => ws.length > 1)
  const order = frame.entries.map(e => `${e.word} (${e.count})`).join(', ')
  const tieText = ties.length
    ? ` Ties were settled by spelling: ${ties.map(([c, ws]) => `count ${c} gives ${ws.join(' before ')}`).join('; ')}.`
    : ' No two words share a count here, so spelling never had to break a tie.'
  return `Every distinct word is now ordered by count from high to low: ${order}.${tieText}`
}

function doneNarration(frame) {
  return `The ranking is final, so the answer is simply its first ${frame.result.length} entr${frame.result.length === 1 ? 'y' : 'ies'}: ${frame.result.join(', ')}. Words after that point cannot belong, because each one has a lower count or the same count with a later spelling.`
}

function narrate(frame, run) {
  if (frame.phase === 'start') return startNarration(frame, run)
  if (frame.phase === 'count') return countNarration(frame, run)
  if (frame.phase === 'sort') return sortNarration(frame)
  return doneNarration(frame)
}

function beatsFor(frames, title, run) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const rawId = scene?.id
  const id = ALIASES[rawId] ?? rawId
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, title, trace).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (['start', 'count', 'sort', 'done'].includes(id)) return beatsFor(frames.filter(f => f.phase === id), title, run)
  // Unknown scene id: show the whole run so the scene is never empty.
  return beatsFor(frames, title, run)
}

function WordStrip({ words, index }) {
  return <div role="list" aria-label="Input words" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '6px 0' }}>
    {words.map((w, i) => {
      const current = i === index
      const read = Number.isInteger(index) && i < index
      return <span role="listitem" key={i} style={{
        padding: '2px 6px', borderRadius: 4, border: '1px solid currentColor', fontFamily: 'monospace',
        background: current ? 'var(--primary, #0891b2)' : 'transparent', color: current ? '#fff' : 'inherit',
        opacity: current || read || !Number.isInteger(index) ? 1 : 0.45,
      }}>{w}</span>
    })}
  </div>
}

function TallyTable({ frame }) {
  const maxCount = Math.max(1, ...frame.entries.map(e => e.count))
  const ranked = frame.phase === 'sort' || frame.phase === 'done'
  const chosen = new Set(frame.chosen ?? [])
  return <table style={{ borderCollapse: 'collapse', margin: '6px 0' }}>
    <thead><tr>{ranked && <th style={{ textAlign: 'left', paddingRight: 8 }}>rank</th>}<th style={{ textAlign: 'left', paddingRight: 8 }}>word</th><th style={{ textAlign: 'left' }}>count</th></tr></thead>
    <tbody>
      {frame.entries.length === 0 && <tr><td colSpan={ranked ? 3 : 2}><em>empty</em></td></tr>}
      {frame.entries.map((e, i) => {
        const active = frame.phase === 'count' && e.word === frame.word
        const picked = chosen.has(e.word)
        return <tr key={e.word} style={{ background: active ? 'rgba(8,145,178,0.18)' : picked ? 'rgba(46,125,50,0.18)' : 'transparent' }}>
          {ranked && <td style={{ paddingRight: 8 }}>{i + 1}</td>}
          <td style={{ paddingRight: 8, fontFamily: 'monospace', fontWeight: active || picked ? 700 : 400 }}>{e.word}</td>
          <td>
            <span aria-hidden="true" style={{ display: 'inline-block', height: 10, width: `${(e.count / maxCount) * 80}px`, background: picked ? '#2e7d32' : 'var(--primary, #0891b2)', marginRight: 6, verticalAlign: 'middle' }} />
            {e.count}
          </td>
        </tr>
      })}
    </tbody>
  </table>
}

function BeatPicture({ beat, input }) {
  const { frame } = beat
  if (!frame) return <p>{beat.narration}</p>
  return <div>
    <p><strong>{frame.message}</strong></p>
    {input && <WordStrip words={input.words} index={frame.phase === 'count' ? frame.index : undefined} />}
    <TallyTable frame={frame} />
    {frame.phase === 'done' && input && <p>k = {input.k}, answer: <output>{frame.result.join(', ')}</output></p>}
    <p>{beat.narration}</p>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  if (beat?.frame !== undefined && (beat.narration || beat.frame)) {
    return <BeatPicture beat={beat} input={(beat.run ?? run)?.input} />
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(b => b.frame)
  if (!pictured.length) return <>{beats.map((b, index) => <p key={index}>{b.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((b, index) => <li key={index} style={{ marginBottom: 12 }}><BeatPicture beat={b} input={(b.run ?? run)?.input} /></li>)}</ol>
  </>
}
