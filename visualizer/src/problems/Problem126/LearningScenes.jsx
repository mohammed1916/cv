// Guided-story scenes for Word Ladder II. Each scene is one pseudocode line that the run highlights,
// and it draws the BFS layers, the parent walk and the answers using the frames that run on that line.
import { buildTrace, parseInput, code } from './algorithm.js'

// The scene ids match the pseudocode lines in code (line 1 is the header).
const LINE_SCENES = [
  { id: 'line-2-load', line: 2, title: 'Load the word list into a set' },
  { id: 'line-3-end-listed', line: 3, title: 'Is endWord in the list?' },
  { id: 'line-8-expand', line: 8, title: 'Expand each word in the layer' },
  { id: 'line-11-layer', line: 11, title: 'Finish the layer' },
  { id: 'line-13-trace', line: 13, title: 'Walk parent links back' },
  { id: 'line-14-return', line: 14, title: 'Return the sorted sequences' },
]

const SCENE_BY_ID = Object.fromEntries(LINE_SCENES.map(scene => [scene.id, scene]))

// Authored inputs (not taken from the problem statement). Used only when a run never reaches a line.
const FALLBACK_INPUT = '{"beginWord":"tan","endWord":"bin","wordList":["ten","tin","bin","bet"]}'
const FALLBACK_BY_LINE = {
  3: '{"beginWord":"tan","endWord":"fox","wordList":["ten","tin"]}',
}

// Narration for each line. Each one says what the line does and why the loop behaves as it does.
export const SCENE_TEXT = {
  'line-2-load': 'The word list becomes a set, so each one-letter change can be checked for membership in one step. The first frame also confirms that endWord is one of the words.',
  'line-3-end-listed': 'If endWord is not in the list, no sequence can finish there, so the answer is an empty list and the search never starts.',
  'line-8-expand': 'Each word in the current layer tries all of its one-letter changes. A dictionary word seen for the first time joins the next layer, and every edge into the shortest distance is kept as a parent.',
  'line-11-layer': 'The whole layer has been expanded and the next layer becomes the current one. The loop stops as soon as endWord has a distance, because longer routes cannot be shortest.',
  'line-13-trace': 'Walking parent links from endWord back to beginWord collects one shortest sequence per walk. Every parent is followed, so no shortest sequence is lost.',
  'line-14-return': 'All walks are finished. The sequences are sorted so the answer always has one fixed order.',
}

// Returns the frames that run on one pseudocode line. If the run never reaches that line, uses an authored input.
function framesFor(run, line) {
  const own = run.frames.filter(frame => frame.activeLine === line)
  if (own.length) return { frames: own, input: run.input, sampleInput: null }
  const sampleText = FALLBACK_BY_LINE[line] ?? FALLBACK_INPUT
  const sample = buildTrace(parseInput(sampleText))
  return { frames: sample.frames.filter(frame => frame.activeLine === line), input: sample.input, sampleInput: sampleText }
}

const CHIP = {
  display: 'inline-block', padding: '3px 6px', margin: 2, border: '1px solid var(--border)', borderRadius: 4,
  fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)',
}
const CHIP_STATE = {
  focus: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  neighbour: { background: '#fbbf24', color: '#111827' },
  added: { background: '#86efac', color: '#14532d' },
  path: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  muted: { opacity: 0.5 },
}

function Chip({ word, state }) {
  return <span style={{ ...CHIP, ...(state ? CHIP_STATE[state] : null) }}>{word}</span>
}

// One column per BFS layer. The focus word, its dictionary neighbours and the newly added words are coloured.
function LayerBoard({ frame }) {
  const layers = frame.layers ?? []
  const discovered = new Set(frame.discovered ?? [])
  const neighbours = new Set(frame.neighbours ?? [])
  return <div aria-label="Breadth-first layers" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {layers.map((layer, depth) => <div key={depth} style={{
      display: 'flex', flexDirection: 'column', gap: 4, padding: 6, minWidth: 90, borderRadius: 6,
      border: depth === frame.depth ? '2px solid var(--primary)' : '1px solid var(--border)',
    }}>
      <small>distance {depth}</small>
      {layer.length === 0 ? <small>none</small> : layer.map(word => {
        const state = frame.focus === word ? 'focus'
          : discovered.has(word) ? 'added'
            : neighbours.has(word) ? 'neighbour' : null
        return <Chip key={word} word={word} state={state} />
      })}
    </div>)}
  </div>
}

// The endWord check: the word list as chips, with endWord marked.
function MembershipBoard({ input, frame }) {
  return <div aria-label="Word list" style={{ margin: '8px 0' }}>
    {input.wordList.map(word => <Chip key={word} word={word} state={word === input.endWord ? 'focus' : 'muted'} />)}
    {frame.compare && <p>{frame.compare.left.label}: <output>{String(frame.compare.left.value)}</output>. {frame.compare.verdict}</p>}
  </div>
}

// The path being walked back, from endWord on the left to the word being checked.
function PathBoard({ frame }) {
  const path = frame.path ?? []
  if (!path.length) return null
  return <div aria-label="Path being traced" style={{ margin: '8px 0' }}>
    {path.map((word, index) => <Chip key={`${index}-${word}`} word={word} state="path" />)}
  </div>
}

function SequenceList({ sequences, empty }) {
  if (!sequences.length) return <p><em>{empty}</em></p>
  return <ul style={{ fontFamily: 'monospace' }}>{sequences.map((sequence, index) => <li key={index}>{sequence.join(' → ')}</li>)}</ul>
}

// One frame on the line: its visual, the solver's message and the reason it matters.
function FrameBeat({ info, frame, input }) {
  const isLayer = info.line === 8 || info.line === 11
  return <li>
    <p><strong>{frame.message}</strong></p>
    {info.line === 2 || info.line === 3 ? <MembershipBoard input={input} frame={frame} /> : null}
    {isLayer ? <LayerBoard frame={frame} /> : null}
    {info.line === 13 ? <>
      <PathBoard frame={frame} />
      {frame.from && frame.to && <p>Step from <output>{frame.from}</output> back to parent <output>{frame.to}</output>.</p>}
    </> : null}
    {info.line === 14 ? <SequenceList sequences={frame.paths ?? []} empty="No sequence reaches endWord, so the answer is empty." /> : null}
    {frame.why && <p>{frame.why}</p>}
  </li>
}

export function getLearningSteps({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info || !run) return []
  const { frames, sampleInput } = framesFor(run, info.line)
  return frames.map(frame => ({
    title: scene.title,
    narration: `${SCENE_TEXT[info.id]} ${frame.why}`,
    frame,
    sampleInput,
  }))
}

export default function LearningScenes({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info) return <p>{scene.title}</p>
  if (!run) return <p>No valid input.</p>
  const { frames, input, sampleInput } = framesFor(run, info.line)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    <pre aria-label="Pseudocode line"><code>{code[info.line - 1]}</code></pre>
    {sampleInput && <p><em>This input never reaches this line, so the example below uses an authored input: {sampleInput}.</em></p>}
    <ol>{frames.map((frame, index) => <FrameBeat key={index} info={info} frame={frame} input={input} />)}</ol>
  </>
}

export { LINE_SCENES }
