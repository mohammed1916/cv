// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const cellBase = { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }

// Authored sample inputs for edge scenes. They are not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-reuse-word', label: 'One word used twice', input: '{"s":"aaaa","wordDict":["a"]}' },
  { sceneId: 'edge-no-split', label: 'No way to finish', input: '{"s":"helloworl","wordDict":["hello","world"]}' },
  { sceneId: 'edge-whole-word', label: 'The whole string is one word', input: '{"s":"garden","wordDict":["garden","gar"]}' },
]

export const traceFor = input => buildTrace(parseInput(input))

// Scene ids in order. Each code scene shows the frames drawn at one pseudocode line.
export const SCENE_TEXT = {
  'input-output': 'The input is a string s and a list of dictionary words. The output is true when s can be cut into pieces that are each a dictionary word, reusing words as often as needed. Otherwise it is false.',
  'dp-meaning': 'Build a table dp with one entry per prefix length. dp[k] is true when the first k letters of s can be cut into dictionary words. dp[0] is true because the empty prefix needs no words.',
  'code-init': 'Lines 1 to 4 set up the words as a set, mark every dp entry false, then set dp[0] to true. This true entry is the starting point for every chain of words.',
  'code-outer': 'Line 5 walks i through every prefix length. For each i we ask whether the prefix s[0:i] can be cut into words.',
  'code-inner': 'Line 6 tries each split point j below i. The left part is s[0:j] and the right part is s[j:i].',
  'code-check': 'Line 7 is the test. The split works only when dp[j] is true and the right part is a dictionary word.',
  'code-record': 'Line 8 sets dp[i] to true when the test passes. Line 9 then stops the inner loop, because one valid split is enough.',
  'code-return': 'Line 10 returns dp[len(s)], which answers the whole string.',
  'edge-reuse-word': 'A word can be used more than once. Here the single word "a" builds every prefix, so the table fills with true from left to right.',
  'edge-no-split': 'When no split reaches the end, every later entry stays false. The last entry dp[len(s)] is what the answer reads.',
  'edge-whole-word': 'The whole string can be one dictionary word. Then dp[len(s)] is set by the split at j = 0, where dp[0] is true.',
}

export const SCENE_ORDER = [
  'input-output', 'dp-meaning', 'code-init', 'code-outer', 'code-inner', 'code-check',
  'code-record', 'code-return', 'edge-reuse-word', 'edge-no-split', 'edge-whole-word',
]

const CODE_FILTERS = {
  'code-init': frame => frame.phase === 'init',
  'code-outer': frame => frame.activeLine === 5,
  'code-inner': frame => frame.activeLine === 6,
  'code-check': frame => frame.activeLine === 7,
  'code-record': frame => frame.activeLine === 8 || frame.activeLine === 9,
  'code-return': frame => frame.activeLine === 10,
}

// Pictures: the dp table, with the prefix being decided and the split being tested highlighted.
function DpTable({ dp, i = null, j = null, s }) {
  return <div aria-label="dp table" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {dp.map((value, k) => {
      const hot = k === i
      const split = k === j
      const background = value ? 'var(--primary)' : 'var(--surface)'
      const color = value ? 'var(--on-primary, #fff)' : 'var(--text)'
      return <span key={k} style={{
        ...cellBase, background, color,
        outline: hot ? '2px solid var(--text)' : split ? '2px dashed var(--text)' : 'none',
      }}>
        <span>{value ? 'T' : 'F'}</span>
        <small style={{ fontSize: '0.7em' }}>dp[{k}]{s && k > 0 ? ` ${s.slice(0, k).slice(-1)}` : ''}</small>
      </span>
    })}
  </div>
}

function WordChips({ words }) {
  return <div aria-label="Dictionary" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    <span>Dictionary:</span>
    {words.map(word => <span key={word} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{word}</span>)}
  </div>
}

// Shows the string with the prefix s[0:i] and the candidate suffix s[j:i] marked.
function Span({ s, i = null, j = null }) {
  const cells = [...s].map((letter, k) => {
    let background = 'var(--surface)'
    if (i !== null && k < i) background = j !== null && k >= j ? 'var(--primary)' : 'rgba(127,127,127,0.18)'
    return <span key={k} style={{ ...cellBase, background, color: 'var(--text)' }}>{letter}</span>
  })
  return <div aria-label="String s" style={{ display: 'flex', gap: 3, margin: '6px 0' }}>{cells}</div>
}

function frameBody(frame, run) {
  return <>
    <p>{frame.message}</p>
    <DpTable dp={frame.dp} i={frame.i} j={frame.j} s={run.s} />
    {frame.i !== null && <Span s={run.s} i={frame.i} j={frame.j} />}
    {frame.slice !== null && frame.slice !== undefined && <p>Candidate right part: <code>{frame.slice}</code>, in dictionary: <strong>{String(frame.inDict)}</strong>, dp[j]: <strong>{String(frame.dpJ)}</strong></p>}
  </>
}

// Builds one step per frame the scene draws. The narration is the scene text plus the frame's own message.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  if (scene.id === 'input-output' || scene.id === 'dp-meaning') return [{ title: scene.title, narration: text }]
  const filter = CODE_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  return [{ title: scene.title, narration: text }]
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id]

  if (id.startsWith('edge-')) {
    const example = edgeExamples.find(item => item.sceneId === id)
    if (!example) return <p>{text}</p>
    const sample = traceFor(example.input)
    const last = sample.frames.filter(frame => frame.phase === 'done')[0]
    return <>
      <p>{text}</p>
      <p><strong>{example.label}</strong></p>
      <Span s={sample.s} />
      <WordChips words={sample.wordDict} />
      <DpTable dp={last.dp} s={sample.s} />
      <p>Result for this example: <output>{String(sample.result)}</output></p>
    </>
  }

  if (!run) return <p>{text}</p>

  if (id === 'input-output') return <>
    <p>{text}</p>
    <p>String: <code>{run.s}</code></p>
    <WordChips words={run.wordDict} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>

  if (id === 'dp-meaning') {
    const start = run.frames.find(frame => frame.phase === 'init')
    return <>
      <p>{text}</p>
      <Span s={run.s} />
      <DpTable dp={start ? start.dp : []} s={run.s} />
    </>
  }

  if (id === 'code-return') {
    const done = run.frames.find(frame => frame.phase === 'done')
    return <>
      <p>{text}</p>
      {done && <DpTable dp={done.dp} s={run.s} />}
      <p>Result: <output>{String(run.result)}</output></p>
    </>
  }

  const filter = CODE_FILTERS[id]
  const frames = filter ? run.frames.filter(filter) : []
  if (!frames.length) return <><p>{text}</p><p>This step does not run for the current input.</p></>
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}>{frameBody(frame, run)}</li>)}</ol>
  </>
}
