// Guided-story scenes for Problem 745 (prefix and suffix search).
// Every pictured beat is a real frame from buildTrace: the keys a word adds, the keys it takes over
// from an earlier word, and the single lookup each query performs all come from the solver.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm.js'

// Concept scenes that explain the idea before any frame is shown.
const TEXT = {
  problem: 'We get a list of words and then a stream of questions. Each question names a starting piece and an ending piece; we must report the position of the latest word in the list that begins with the first piece and ends with the second, or -1 when no word fits both.',
  'input-output': 'Input: the word list and a list of [start piece, end piece] questions, either piece possibly empty. Output: one position per question, in the order the questions were asked.',
  requirements: 'Both conditions must hold for the same word. When several words qualify, the one appearing furthest along the list wins. An empty piece places no restriction on that end.',
  intuition: 'Reason first: a question is really one compound fact, "this ending together with this beginning". If we glue the two pieces into a single string with a separator that cannot appear in a word, each question becomes one exact lookup instead of a scan.',
  alternatives: 'Scanning the words from the back and testing both ends works, but costs a pass over the list for every question. Two separate tries, one for beginnings and one for endings, need an intersection step. The glued-key table answers each question in one lookup at the price of more memory up front.',
  'chosen-strategy': 'For every word, in list order, write every ending#beginning combination into a table with the word\'s position. Writing later words over earlier ones leaves each key holding the largest position. A question then reads exactly one key.',
}

// Authored edge inputs (independently written). Each expected answer is checked against the solver.
const EDGE_CASES = {
  absent: { input: { words: ['moon', 'mint'], queries: [['mo', 't']] }, answer: [-1], note: 'One word starts with "mo" and another ends with "t", but no single word has both, so the glued key was never written and the answer is -1.' },
  overwrite: { input: { words: ['tap', 'trap', 'tap'], queries: [['t', 'p'], ['tr', '']] }, answer: [2, 1], note: 'The word "tap" appears twice. Its second copy rewrites every key with the larger position, while "tr" with an empty ending is only produced by "trap".' },
  empty: { input: { words: ['ox', 'yak'], queries: [['', '']] }, answer: [1], note: 'Both pieces empty means every word qualifies; the key "#" is rewritten by each word, so it ends up holding the last position.' },
}

function edgeKey(id) {
  if (!id.startsWith('edge')) return null
  if (/absent|missing|none|not-?found|no-match/.test(id)) return 'absent'
  if (/overwrite|duplicate|later|largest|repeat/.test(id)) return 'overwrite'
  if (/empty|blank/.test(id)) return 'empty'
  return null
}

function phasesFor(id) {
  if (/^(start|setup|init)|constructor|begin/.test(id)) return ['start']
  if (/insert|build|precompute|table|keys/.test(id)) return ['insert']
  if (/query|lookup|search|ask/.test(id)) return ['query']
  if (/done|result|return|answer|finish/.test(id)) return ['done']
  if (/inspect|visit|update|implementation|loop|walk|step/.test(id)) return ['insert', 'query']
  return null
}

function narrate(frame, input) {
  if (frame.phase === 'insert') {
    const over = frame.overwrote ?? []
    const dup = frame.keys.length - (frame.distinctKeys ?? frame.keys.length)
    const parts = [frame.why]
    if (dup > 0) parts.push(`${dup} of the generated combinations repeat within this word, so only ${frame.distinctKeys} are distinct.`)
    if (over.length) parts.push(`${over.length} key${over.length === 1 ? ' was' : 's were'} already present from an earlier word and now point to position ${frame.wordIndex} instead.`)
    else if (frame.wordIndex > 0) parts.push('None of its keys collided with an earlier word.')
    parts.push(`The table now holds ${frame.tableSize} distinct keys.`)
    return parts.join(' ')
  }
  if (frame.phase === 'query') {
    const [pref, suff] = input.queries[frame.queryIndex]
    const ans = frame.answers[frame.queryIndex]
    return `${frame.why}${ans >= 0 ? ` Check: "${input.words[ans]}" starts with "${pref}" and ends with "${suff}".` : ''}`
  }
  return frame.why
}

function beatsFrom(frames, title, input) {
  return frames.map(frame => ({ title, narration: narrate(frame, input), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const id = String(scene.id ?? scene)
  const title = scene.title ?? id
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  const edge = edgeKey(id)
  if (edge) {
    const { input, answer, note } = EDGE_CASES[edge]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(answer)}, solver gives ${JSON.stringify(trace.result)}`)
    return [{ title, narration: note, frame: null, run: trace }, ...beatsFrom(trace.frames, title, trace.input).map(beat => ({ ...beat, run: trace }))]
  }
  if (!run || !Array.isArray(run.frames)) return []
  const phases = phasesFor(id)
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  return beatsFrom(frames, title, run.input)
}

export default function LearningScenes({ beat, run }) {
  const source = beat?.run ?? run
  if (!source) return <p role="status">Enter valid input to see this scene.</p>
  const frame = beat?.frame
  const { words, queries } = source.input
  const overKeys = new Set((frame?.overwrote ?? []).map(o => o.key))
  const wordRole = i => {
    if (!frame) return ''
    if (frame.phase === 'insert') return i < frame.wordIndex ? 'done' : i === frame.wordIndex ? 'active' : ''
    if (frame.phase === 'query') return i === frame.wordIndex ? 'match' : 'done'
    return 'done'
  }
  const answered = frame ? frame.answers.length : 0
  return <>
    {beat?.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <IndexedSequence label="Words (position = index)" length={words.length} valueAt={i => words[i]} active={frame && frame.wordIndex >= 0 ? frame.wordIndex : -1} roleAt={wordRole} />
    {frame?.phase === 'insert' && <>
      <IndexedSequence label={`Keys written by "${words[frame.wordIndex]}" (ending#beginning)`} length={frame.keys.length} valueAt={i => frame.keys[i]} roleAt={i => overKeys.has(frame.keys[i]) ? 'changed' : ''} />
      {frame.overwrote.length > 0 && <p>Taken over from earlier words: {frame.overwrote.map(o => `"${o.key}" (was ${o.previous})`).join(', ')}</p>}
    </>}
    {frame?.phase === 'query' && <p role="status">
      f("{queries[frame.queryIndex][0]}", "{queries[frame.queryIndex][1]}") reads key <strong>"{frame.key}"</strong>: {frame.answers[frame.queryIndex] >= 0 ? <>found, position <strong>{frame.answers[frame.queryIndex]}</strong></> : <>absent, answer <strong>-1</strong></>}
    </p>}
    {frame && <p>Table size: {frame.tableSize} keys{answered ? ` | answers so far: [${frame.answers.join(', ')}]` : ''}</p>}
    {beat?.narration && <p>{beat.narration}</p>}
  </>
}
