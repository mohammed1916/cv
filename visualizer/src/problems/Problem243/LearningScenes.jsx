// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// except the authored sample inputs below, which are used only for edge and comparison scenes.
import { buildTrace, parseInput } from './algorithm.js'

const CELL_STYLE = {
  base: { minWidth: 56, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px 4px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface)', color: 'var(--text)' },
  current: { outline: '2px solid #0ea5e9' },
  latest: { background: '#fef3c7', color: '#0f172a', borderColor: '#b45309' },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// Authored sample inputs with their own words. They are used only where a scene needs a second example.
const SAMPLES = {
  intuition: { words: ['lake', 'river', 'stone', 'lake', 'river'], word1: 'lake', word2: 'river' },
  adjacent: { words: ['pine', 'oak', 'elm', 'moss'], word1: 'pine', word2: 'oak' },
  repeated: { words: ['oak', 'elm', 'oak', 'pine', 'elm', 'oak'], word1: 'oak', word2: 'pine' },
  allPairs: { words: ['oak', 'elm', 'pine', 'oak', 'elm', 'pine'], word1: 'oak', word2: 'pine' },
}

const sampleRun = key => buildTrace(parseInput(JSON.stringify(SAMPLES[key])))

// Shows the list of words. The current word is outlined, the latest index of each target is tinted,
// and when a pair is measured both of its words are filled.
function WordStrip({ label, words, word1, word2, frame }) {
  const current = frame?.i ?? -1
  const index1 = frame?.index1 ?? -1
  const index2 = frame?.index2 ?? -1
  const measuring = frame?.phase === 'measure'
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {words.map((word, index) => {
      const latest = index === index1 || index === index2
      const style = {
        ...CELL_STYLE.base,
        ...(latest ? CELL_STYLE.latest : {}),
        ...(measuring && latest ? CELL_STYLE.pair : {}),
        ...(index === current ? CELL_STYLE.current : {}),
      }
      const tag = word === word1 ? 'word1' : word === word2 ? 'word2' : ''
      return <span key={index} style={style}>
        <span>{word}</span>
        <small style={{ fontSize: '0.75em' }}>{index}{tag ? ` · ${tag}` : ''}</small>
      </span>
    })}
  </div>
}

function LatestIndexes({ frame, word1, word2 }) {
  return <p>
    Latest {word1}: <output>{frame.index1 >= 0 ? frame.index1 : 'not seen'}</output>,
    latest {word2}: <output>{frame.index2 >= 0 ? frame.index2 : 'not seen'}</output>,
    best so far: <output>{frame.best === null || frame.best === undefined ? 'none yet' : frame.best}</output>
  </p>
}

function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p>{left.label} = {String(left.value)} {op} {right.label} = {String(right.value)}. {verdict}</p>
}

// One frame per matching step: the list, the latest indexes, and the comparison made at that step.
function StepFrames({ run, frames, empty }) {
  if (!frames.length) return <p>{empty}</p>
  const { words, word1, word2 } = run.input
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <WordStrip label={`Step ${index + 1}`} words={words} word1={word1} word2={word2} frame={frame} />
    <LatestIndexes frame={frame} word1={word1} word2={word2} />
    <Compare frame={frame} />
  </li>)}</ol>
}

// The final state of the run: the list with the latest indexes and the answer.
function Outcome({ run }) {
  const { words, word1, word2 } = run.input
  const frame = run.frames.at(-1)
  return <>
    <WordStrip label="Input words" words={words} word1={word1} word2={word2} frame={frame} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// Every occurrence pair with its gap, so the repeated work of the all-pairs method is visible.
function AllPairs() {
  const { words, word1, word2 } = SAMPLES.allPairs
  const first = words.flatMap((w, i) => (w === word1 ? [i] : []))
  const second = words.flatMap((w, i) => (w === word2 ? [i] : []))
  const pairs = first.flatMap(i => second.map(j => ({ i, j, gap: Math.abs(i - j) })))
  const best = Math.min(...pairs.map(pair => pair.gap))
  return <>
    <WordStrip label="Sample words" words={words} word1={word1} word2={word2} frame={{ i: -1, index1: -1, index2: -1 }} />
    <ul aria-label="Compared pairs">
      {pairs.map(pair => <li key={`${pair.i}-${pair.j}`} style={{ fontWeight: pair.gap === best ? 700 : 400 }}>
        {word1} at {pair.i} and {word2} at {pair.j}: gap {pair.gap}{pair.gap === best ? ', the smallest' : ''}
      </li>)}
    </ul>
    <p>All-pairs checked <output>{pairs.length}</output> pairs. The one-pass method reads each word once and keeps two numbers.</p>
  </>
}

// Tiny sample where the newest occurrence replaces the older one. Shows the gap with the newest index.
function RepeatedSample() {
  const sample = sampleRun('repeated')
  const { words, word1, word2 } = sample.input
  const measured = sample.frames.filter(frame => frame.phase === 'measure')
  return <>
    <WordStrip label="Repeated sample" words={words} word1={word1} word2={word2} frame={sample.frames.at(-1)} />
    <ul>{measured.map((frame, index) => <li key={index}>{frame.message}</li>)}</ul>
    <p>Final answer for this sample: <output>{sample.result}</output>.</p>
  </>
}

// Tiny sample where the two targets sit next to each other.
function AdjacentSample() {
  const sample = sampleRun('adjacent')
  const { words, word1, word2 } = sample.input
  const measured = sample.frames.filter(frame => frame.phase === 'measure')
  return <>
    <WordStrip label="Adjacent sample" words={words} word1={word1} word2={word2} frame={sample.frames.at(-1)} />
    <ul>{measured.map((frame, index) => <li key={index}>{frame.message}</li>)}</ul>
    <p>Final answer for this sample: <output>{sample.result}</output>.</p>
  </>
}

// Static sample for the latest-index idea: the closest pairs are the ones where the newest index is used.
function IntuitionSample() {
  const sample = sampleRun('intuition')
  const { words, word1, word2 } = sample.input
  const measured = sample.frames.filter(frame => frame.phase === 'measure')
  return <>
    <WordStrip label="Intuition sample" words={words} word1={word1} word2={word2} frame={sample.frames.at(-1)} />
    <ul>{measured.map((frame, index) => <li key={index}>{frame.message}</li>)}</ul>
  </>
}

export const SCENE_TEXT = {
  'input-output': 'The input is an object with a list of words and two target words, word1 and word2. The output is the smallest distance between an occurrence of word1 and an occurrence of word2, where distance is the difference of their positions.',
  'expected-answer': 'The answer is the smallest gap over every pair where one position holds word1 and the other holds word2. The order of the two targets in the query does not matter.',
  'req-targets': 'word1 and word2 must be different words, and both must appear in the list. A word that appears several times can be paired with any occurrence of the other target.',
  'intuition-latest-index': 'Read left to right. A newer occurrence is never farther from the next target than an older one, so only the latest index of each target needs to be kept.',
  'edge-adjacent-targets': 'When the two targets sit next to each other, their gap is 1, the smallest gap possible between two different positions.',
  'edge-repeated-target': 'When a target repeats, the newer occurrence replaces the older one. The gap is always measured from the newest index, so the closest pair is still found.',
  'alt-all-pairs': 'Compare every occurrence of word1 with every occurrence of word2 and keep the smallest gap. This is correct, but it checks many pairs that one scan would skip.',
  'chosen-strategy': 'The chosen method reads the list once and keeps two latest indexes and the best gap. It takes O(n) time and O(1) extra space.',
  'impl-start': 'Start with both latest indexes unset and no best gap, because nothing has been read yet.',
  'impl-scan': 'The loop reads each word in order. Each word is compared with word1 and word2 before anything else changes.',
  'impl-match1': 'When the word is word1, its latest index is replaced with the current position.',
  'impl-match2': 'When the word is not word1 but is word2, its latest index is replaced with the current position.',
  'impl-measure': 'Once both targets have been seen, the gap between their latest indexes is a candidate, and the smaller one is kept.',
  'impl-done': 'The loop has read every word, so the best gap is the answer.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-match1': frame => frame.phase === 'match1',
  'impl-match2': frame => frame.phase === 'match2',
  'impl-measure': frame => frame.phase === 'measure',
  'impl-done': frame => frame.phase === 'done',
}

// Narration for each scene. Implementation scenes take one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return null

  if (IMPLEMENTATION_FILTERS[id]) {
    return <StepFrames run={run} frames={run.frames.filter(IMPLEMENTATION_FILTERS[id])} empty="This step does not run for the current input." />
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-targets') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'intuition-latest-index') return <>
    <p>{SCENE_TEXT[id]}</p>
    <IntuitionSample />
  </>

  if (id === 'edge-adjacent-targets') return <>
    <p>{SCENE_TEXT[id]}</p>
    <AdjacentSample />
  </>

  if (id === 'edge-repeated-target') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RepeatedSample />
  </>

  if (id === 'alt-all-pairs') return <>
    <p>{SCENE_TEXT[id]}</p>
    <AllPairs />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
