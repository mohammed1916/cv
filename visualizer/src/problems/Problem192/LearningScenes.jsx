// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample for the edge scene: repeated spaces, a blank line and a word that appears in two places.
const EDGE_TEXT = '  pear  fig\n\npear kiwi  fig  '

const IMPLEMENTATION_FILTERS = {
  'impl-split': frame => frame.phase === 'split',
  'impl-sort': frame => frame.phase === 'sort',
  'impl-count': frame => frame.phase === 'count' && frame.word !== null,
  'impl-rank': frame => frame.phase === 'rank',
  'impl-print': frame => frame.phase === 'print',
}

const IMPLEMENTATION_TEXT = {
  'impl-split': 'Split the text at whitespace. Each piece becomes one word, and empty pieces are dropped before anything else happens.',
  'impl-sort': 'Sort the words so that equal words sit next to each other. The order of the original text no longer matters.',
  'impl-count': 'Walk the sorted words. A word equal to the last pair adds one to its count. A different word opens a new pair with count 1.',
  'impl-rank': 'Order the pairs by count, highest first. Ties are broken alphabetically, so the output is the same on every run.',
  'impl-print': 'Print each ranked pair as "word count", one line at a time, in rank order.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a text of words separated by whitespace. The output is one line per distinct word, written as "word count", with the most frequent word first. This is a shell task, so the visual models the pipeline step by step.',
  'req-whitespace': 'Words are separated by any run of spaces, tabs or newlines. Repeated separators must not create empty words, so they are dropped when the text is split.',
  'req-aggregate': 'Every occurrence of a word must be added up before the ranking starts. Counting the first copy only would give a wrong number for the rest.',
  'edge-repeated-space': 'In this text, extra spaces, a blank line and trailing spaces surround the words. The split keeps only the words, so pear and fig are each counted correctly.',
  'chosen-strategy': 'Sorting puts equal words side by side, so one pass can count them. The ranking then needs only one sort of the pairs. This takes O(n log n) time for n words and O(n) space.',
  'alt-hash-count': 'A hash map can count each word in one pass without sorting. The output still needs the pairs ordered by count, so the final sort is needed either way. The shell pipeline uses sorting because sort and uniq are standard tools.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const chipStyle = { display: 'inline-block', padding: '2px 7px', margin: '2px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' }
const hotChipStyle = { ...chipStyle, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

function Chips({ words, hot = -1, label }) {
  if (!words.length) return <p><em>no words</em></p>
  return <div aria-label={label} style={{ margin: '8px 0' }}>
    {words.map((word, index) => <span key={`${index}-${word}`} style={index === hot ? hotChipStyle : chipStyle}>{word}</span>)}
  </div>
}

function SplitView({ run }) {
  const words = run.frames.filter(IMPLEMENTATION_FILTERS['impl-split']).map(frame => frame.word)
  const pieces = run.input.split(/\s+/).length
  return <>
    <p>The raw text has {pieces} piece(s) when split on every single space. Splitting on runs of whitespace keeps {words.length} word(s).</p>
    <Chips words={words} label="Words after the split" />
  </>
}

function SortView({ run }) {
  const final = run.frames.find(frame => frame.phase === 'sort')
  if (!final) return null
  return <>
    <p>Before sorting, the words are in text order:</p>
    <Chips words={final.tokens} label="Words before sorting" />
    <p>After sorting, equal words sit together:</p>
    <Chips words={final.sorted} label="Words after sorting" />
  </>
}

function CountView({ run }) {
  const rows = run.frames.filter(IMPLEMENTATION_FILTERS['impl-count'])
  if (!rows.length) return null
  return <div style={{ maxHeight: 220, overflowY: 'auto' }}>
    <table aria-label="Counting steps" style={{ borderCollapse: 'collapse', fontSize: '0.9em' }}>
      <thead><tr><th>Current word</th><th>Last pair word</th><th>Result</th><th>Pairs so far</th></tr></thead>
      <tbody>{rows.map((frame, index) => <tr key={index}>
        <td style={{ padding: '2px 8px', fontFamily: 'monospace' }}>{frame.compare.right.value}</td>
        <td style={{ padding: '2px 8px', fontFamily: 'monospace' }}>{frame.compare.left.value}</td>
        <td style={{ padding: '2px 8px' }}>{frame.compare.op === '==' ? 'same, add one' : 'new pair'}</td>
        <td style={{ padding: '2px 8px' }}>{frame.pairs.length}</td>
      </tr>)}</tbody>
    </table>
  </div>
}

function PairsView({ pairs, title }) {
  if (!pairs?.length) return null
  return <table aria-label={title} style={{ borderCollapse: 'collapse', margin: '8px 0', fontSize: '0.9em' }}>
    <thead><tr><th>word</th><th>count</th></tr></thead>
    <tbody>{pairs.map(pair => <tr key={pair.word}>
      <td style={{ padding: '2px 8px', fontFamily: 'monospace' }}>{pair.word}</td>
      <td style={{ padding: '2px 8px' }}>{pair.count}</td>
    </tr>)}</tbody>
  </table>
}

function RankView({ run }) {
  const countFrames = run.frames.filter(IMPLEMENTATION_FILTERS['impl-count'])
  const counted = countFrames.at(-1)
  const ranked = run.frames.find(frame => frame.phase === 'rank')
  return <>
    <p>Pairs in alphabetical order, as they were created:</p>
    <PairsView pairs={counted?.pairs ?? []} title="Pairs before ranking" />
    <p>Pairs ranked by count, highest first:</p>
    <PairsView pairs={ranked?.pairs ?? []} title="Pairs after ranking" />
  </>
}

function PrintView({ run }) {
  const done = run.frames.find(frame => frame.phase === 'done')
  const lines = done?.output ?? []
  if (!lines.length) return <p><em>nothing is printed for this text</em></p>
  return <ol aria-label="Printed lines" style={{ fontFamily: 'monospace', margin: '8px 0' }}>
    {lines.map((line, index) => <li key={`${index}-${line}`}>{line}</li>)}
  </ol>
}

function EdgeExample() {
  const sample = buildTrace(parseInput(EDGE_TEXT))
  const done = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p>Text with extra spaces, a blank line and trailing spaces (shown with dots for spaces):</p>
    <pre style={{ fontFamily: 'monospace' }}>{EDGE_TEXT.replace(/ /g, '·').replace(/\n/g, '↵\n')}</pre>
    <Chips words={sample.frames.find(frame => frame.phase === 'sort').sorted} label="Edge example sorted words" />
    <p>Printed lines for this example:</p>
    <ol aria-label="Edge example output" style={{ fontFamily: 'monospace' }}>{done.output.map(line => <li key={line}>{line}</li>)}</ol>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'impl-split') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <SplitView run={run} />
  </>

  if (id === 'impl-sort') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <SortView run={run} />
  </>

  if (id === 'impl-count') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <CountView run={run} />
  </>

  if (id === 'impl-rank') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <RankView run={run} />
  </>

  if (id === 'impl-print') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <PrintView run={run} />
  </>

  if (id === 'edge-repeated-space') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample />
  </>

  if (id === 'chosen-strategy' || id === 'alt-hash-count' || id === 'input-output' || id === 'req-whitespace' || id === 'req-aggregate') return <>
    <p>{SCENE_TEXT[id]}</p>
    {id === 'input-output' ? <PrintView run={run} /> : null}
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
