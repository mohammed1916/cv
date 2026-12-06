// Scenes for the guided story. Implementation pictures are drawn from the trace frames of the run the walkthrough uses.
// Edge pictures use authored sample inputs, and every sample is written for this page rather than copied from a statement.
import { buildTrace } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-one-letter', 'req-shortest', 'edge-direct', 'edge-missing-end', 'edge-disconnected'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-wildcard', 'intuition-levels'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-all-pairs'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-buckets', 'impl-dequeue', 'impl-scan', 'impl-enqueue', 'impl-end'] },
]

// Authored inputs for the sample and edge scenes. None of them is taken from a problem statement.
const SAMPLE = { beginWord: 'pen', endWord: 'pig', wordList: ['pan', 'pin', 'pig', 'cat'] }

export const EDGE_EXAMPLES = {
  'edge-direct': { label: 'One change reaches the end', input: { beginWord: 'pen', endWord: 'pan', wordList: ['pan'] } },
  'edge-missing-end': { label: 'The end word is not in the list', input: { beginWord: 'sun', endWord: 'fog', wordList: ['bun', 'bog', 'sin'] } },
  'edge-disconnected': { label: 'The end word is listed but unreachable', input: { beginWord: 'mud', endWord: 'zip', wordList: ['mug', 'mop', 'zip'] } },
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-buckets': frame => frame.phase === 'start',
  'impl-dequeue': frame => frame.phase === 'expand',
  'impl-scan': frame => frame.phase === 'bucket' && frame.compare === null,
  'impl-enqueue': frame => frame.phase === 'bucket' && frame.compare !== null,
  'impl-end': frame => frame.phase === 'reach' || frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-buckets': 'Build the wildcard buckets first. Each word is filed under every pattern made by replacing one letter with *.',
  'impl-dequeue': 'Take the word at the front of the queue. Because the queue is first in, first out, depths never decrease.',
  'impl-scan': 'Read one pattern of the dequeued word. Its bucket holds the words that match it everywhere except that position.',
  'impl-enqueue': 'A word in the bucket is queued only if it has not been visited. Marking it stops it from being queued twice.',
  'impl-end': 'When the end word is dequeued, its depth is the answer. If the queue empties first, the answer is 0.',
}

// Narration for every scene that is not frame-based. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input has a start word, an end word and a list of allowed words, and all of them have the same length. Each move changes exactly one letter, and every word after the start must come from the list. The output is the number of words on the shortest chain, counting both ends.',
  'expected-answer': 'The answer is the depth at which the end word is first taken from the queue. If the end word is never reached, no chain exists and the answer is 0. Depth counts words, so a chain of two words has an answer of 2.',
  'req-one-letter': 'Two words are neighbours when they differ in exactly one position. The highlighted position is where they differ. A pair that differs in two positions cannot be joined by a single move.',
  'req-shortest': 'Every move costs the same, so the first time the end word appears is the shortest chain. A breadth-first search finds it because it explores all words at one depth before any word at the next depth.',
  'intuition-wildcard': 'Words that differ in one position share a pattern with * in that position. Grouping by pattern finds all neighbours of a word without comparing it with every other word. The table shows the buckets for this sample list.',
  'intuition-levels': 'The queue holds words in levels. The start word is depth 1, its neighbours are depth 2, and so on. Each row below is one word taken from the queue, with the depth it was queued at.',
  'alt-all-pairs': 'A direct method compares every pair of words, which costs time proportional to the square of the list length. Buckets replace most of those comparisons with one lookup for each pattern of each dequeued word. The counts below use the sample list.',
  'chosen-strategy': 'The solution uses breadth-first search with wildcard buckets. Breadth-first order gives the shortest depth, and the buckets keep each neighbour lookup cheap. Each bucket is cleared after it is scanned, so no group is walked twice.',
  'edge-direct': 'The start and end words differ in one position, and the end word is in the list. The first dequeued word already has the end word as a neighbour, so the chain has two words.',
  'edge-missing-end': 'The end word is not in the list, so no bucket ever holds it. The search runs out of words to queue and returns 0. The start word is still expanded, which is why the trace has work to show.',
  'edge-disconnected': 'The end word is in the list, but no chain of single changes connects it to the start word. The search queues everything it can reach, never finds the end word, and returns 0.',
}

// Splits a word into one pattern per position, each with one * in place of a letter.
const patternsOf = word => Array.from(word, (_, i) => word.slice(0, i) + '*' + word.slice(i + 1))

// Mirrors the buckets built by buildTrace, in the same order.
function bucketsFor(beginWord, wordList) {
  const words = new Set([...wordList, beginWord])
  const buckets = new Map()
  for (const w of words) for (const pattern of patternsOf(w)) {
    if (!buckets.has(pattern)) buckets.set(pattern, [])
    buckets.get(pattern).push(w)
  }
  return buckets
}

const CELL = {
  base: { display: 'inline-block', minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', margin: 2, borderRadius: 6, border: '1px solid var(--border)' },
  mask: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  diff: { background: 'var(--surface2)', fontWeight: 700 },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
}

// The letters of one word. The position in mask is highlighted, and letters that differ from base are shaded.
function WordCells({ word, base = null, mask = -1 }) {
  return <span aria-label={`Word ${word}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
    {[...word].map((letter, i) => {
      const style = i === mask ? CELL.mask : base && base[i] !== letter ? CELL.diff : CELL.plain
      return <span key={i} style={{ ...CELL.base, ...style }}>{letter}</span>
    })}
  </span>
}

function Chip({ text, tone = 'plain' }) {
  const style = tone === 'seen' ? { background: 'var(--surface2)' } : tone === 'front' ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)' } : {}
  return <span style={{ display: 'inline-block', margin: 3, padding: '3px 8px', borderRadius: 999, border: '1px solid var(--border)', fontFamily: 'monospace', ...style }}>{text}</span>
}

// The queue in order, front on the left. Each word carries the depth it was queued at.
function QueueLane({ words, depths }) {
  if (!words.length) return <p><em>the queue is empty</em></p>
  return <div aria-label="Queue" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 4, margin: '8px 0' }}>
    {words.map((word, i) => <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <Chip text={word} tone={i === 0 ? 'front' : 'plain'} />
      <small>depth {depths[i]}</small>
    </span>)}
  </div>
}

// Every bucket of the sample list, one row per pattern.
function BucketTable({ beginWord, wordList, highlight = null }) {
  const buckets = bucketsFor(beginWord, wordList)
  return <table aria-label="Wildcard buckets" style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <thead><tr><th style={{ textAlign: 'left', padding: '2px 8px' }}>Pattern</th><th style={{ textAlign: 'left', padding: '2px 8px' }}>Words</th></tr></thead>
    <tbody>{[...buckets].map(([pattern, words]) => <tr key={pattern} style={{ background: pattern === highlight ? 'var(--surface2)' : 'transparent' }}>
      <td style={{ padding: '2px 8px', fontFamily: 'monospace' }}>{pattern}</td>
      <td style={{ padding: '2px 8px' }}>{words.map(w => <Chip key={w} text={w} />)}</td>
    </tr>)}</tbody>
  </table>
}

// Two words side by side. The differing position is the only one that changes between them.
function PairCompare({ a, b }) {
  const differ = [...a].reduce((count, letter, i) => count + (letter !== b[i] ? 1 : 0), 0)
  const at = [...a].findIndex((letter, i) => letter !== b[i])
  return <figure aria-label={`Compare ${a} and ${b}`} style={{ margin: '8px 0' }}>
    <p><WordCells word={a} base={b} mask={differ === 1 ? at : -1} /> and <WordCells word={b} base={a} mask={differ === 1 ? at : -1} /></p>
    <figcaption>{differ === 1
      ? `They differ in one position, so ${a} and ${b} are neighbours.`
      : `They differ in ${differ} positions, so they are not neighbours.`}</figcaption>
  </figure>
}

// Each word the search dequeued, in order, with the depth at which it was dequeued.
function LevelRows({ frames }) {
  const expanded = frames.filter(frame => frame.phase === 'expand')
  return <ol aria-label="Dequeue order">
    {expanded.map((frame, i) => <li key={i}>
      <Chip text={frame.snapshot.word} tone={frame.snapshot.word === SAMPLE.endWord ? 'front' : 'plain'} /> at depth {frame.snapshot.depth}
    </li>)}
  </ol>
}

function EdgeOutcome({ example }) {
  const sample = buildTrace(example.input)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <p>Words: {[example.input.beginWord, ...example.input.wordList].map(w => <Chip key={w} text={w} />)} End word: <Chip text={example.input.endWord} /></p>
    <p>Visited at the end: {last.snapshot.visited.map(w => <Chip key={w} text={w} tone="seen" />)}</p>
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

// One frame of an implementation step. Each kind of frame shows what the matching line of code touches.
function ImplFrame({ id, frame, run }) {
  const snap = frame.snapshot
  if (id === 'impl-buckets') return <>
    <BucketTable beginWord={run.input.beginWord} wordList={run.input.wordList} />
  </>
  if (id === 'impl-dequeue') return <>
    <p>Current word: <WordCells word={snap.word} /> at depth {snap.depth}</p>
    <QueueLane words={snap.pending} depths={snap.pendingDepths} />
  </>
  if (id === 'impl-scan') return <>
    <p>Pattern <code>{snap.pattern}</code> for <WordCells word={snap.word} mask={snap.pattern.indexOf('*')} /></p>
    <p>{snap.bucket.length ? snap.bucket.map(w => <Chip key={w} text={w} tone={snap.visited.includes(w) ? 'seen' : 'plain'} />) : 'The bucket is empty or already cleared.'}</p>
  </>
  if (id === 'impl-enqueue') return <>
    <p>Candidate <WordCells word={frame.compare.left.value} base={snap.word} /> from <WordCells word={snap.word} /> has not been visited, so it is queued at depth {snap.depth + 1}.</p>
    <QueueLane words={snap.pending} depths={snap.pendingDepths} />
  </>
  return <p>Result: <output>{snap.result}</output>. {frame.phase === 'reach' ? 'The end word was dequeued.' : 'The queue emptied before the end word.'}</p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <ImplFrame id={id} frame={frame} run={run} />
      <p>{frame.message}</p>
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <EdgeOutcome example={EDGE_EXAMPLES[id]} />

  if (id === 'input-output') return <>
    <p>Start <WordCells word={run.input.beginWord} /> and end <WordCells word={run.input.endWord} /></p>
    <p>Allowed words: {run.input.wordList.map(w => <Chip key={w} text={w} />)}</p>
  </>

  if (id === 'expected-answer') {
    const reached = run.frames.find(frame => frame.phase === 'reach')
    return <>
      <p>{reached ? <>The end word is dequeued at depth <output>{reached.snapshot.depth}</output>.</> : <>The end word is never dequeued, so no chain exists.</>}</p>
      <p>Result for the current input: <output>{run.result}</output></p>
    </>
  }

  if (id === 'req-one-letter') return <>
    <PairCompare a="pen" b="pan" />
    <PairCompare a="pen" b="pig" />
  </>

  if (id === 'req-shortest' || id === 'intuition-levels') {
    const sample = buildTrace(SAMPLE)
    return <>
      <LevelRows frames={sample.frames} />
      <p>Result for the sample: <output>{sample.result}</output></p>
    </>
  }

  if (id === 'intuition-wildcard') return <BucketTable beginWord={SAMPLE.beginWord} wordList={SAMPLE.wordList} highlight="p*n" />

  if (id === 'alt-all-pairs') {
    const words = new Set([...SAMPLE.wordList, SAMPLE.beginWord])
    const n = words.size
    const length = SAMPLE.beginWord.length
    return <>
      <p>All-pairs check on the sample: <output>{n * (n - 1) / 2}</output> pairs, each compared letter by letter.</p>
      <p>Bucket method: <output>{n * length}</output> pattern lookups, one per position of each word.</p>
    </>
  }

  if (id === 'chosen-strategy') return <p>Breadth-first search with wildcard buckets is the approach the code uses.</p>

  return null
}

export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_FILTERS[scene.id]) {
    if (!run) return []
    return run.frames.filter(IMPLEMENTATION_FILTERS[scene.id]).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  if (EDGE_EXAMPLES[scene.id]) {
    const sample = buildTrace(EDGE_EXAMPLES[scene.id].input)
    return [{ title: scene.title, narration: `${SCENE_TEXT[scene.id]} The result for this example is ${sample.result}.` }]
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
