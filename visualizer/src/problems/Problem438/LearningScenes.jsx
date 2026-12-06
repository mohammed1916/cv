// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-same-counts', 'req-overlap', 'edge-single', 'edge-pattern-longer', 'edge-same-letters', 'edge-overlap', 'edge-no-match'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-fixed-window', 'intuition-count-compare'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-sort-window', 'alt-recount-window'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-expand', 'impl-shrink', 'impl-compare', 'impl-finish'] },
]

// Authored sample inputs for the edge scenes. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-single': { label: 'One letter each', input: '{"s":"a","p":"a"}' },
  'edge-pattern-longer': { label: 'Pattern longer than text', input: '{"s":"ab","p":"abc"}' },
  'edge-same-letters': { label: 'Same letters, different counts', input: '{"s":"aabb","p":"ab"}' },
  'edge-overlap': { label: 'Overlapping matches', input: '{"s":"ababa","p":"aba"}' },
  'edge-no-match': { label: 'No window matches', input: '{"s":"xyz","p":"ab"}' },
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-expand': frame => frame.phase === 'expand',
  'impl-shrink': frame => frame.phase === 'shrink',
  'impl-compare': frame => frame.phase === 'compare' || frame.phase === 'match',
  'impl-finish': frame => frame.phase === 'complete',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Count the pattern letters first, and start with an empty window counter. The window will always keep the pattern length.',
  'impl-expand': 'Add the letter at index r to the window counter on the right. The window grows until it reaches the pattern length.',
  'impl-shrink': 'Once r is at least the pattern length, remove the letter at index r minus the pattern length from the window counter. This keeps the window the same size.',
  'impl-compare': 'When the window is full, compare its counts with the pattern counts. Equal counts mean the window is an anagram and its start index is appended to the result.',
  'impl-finish': 'The text has no more letters, so no more windows exist. The result list is returned.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a JSON object with two lowercase strings, s and p. The output is the list of start indices where a substring of s has exactly the same letters and counts as p. The order of the indices follows the text, and an empty list is a valid answer.',
  'expected-answer': 'Each start index marks a window of length |p| in s. A window counts only when every letter appears the same number of times as in p. Windows may overlap, so one index can sit inside several answers.',
  'req-same-counts': 'The same letter set is not enough. In a text window, every letter of p must appear exactly as often as it does in p, and no other letter may appear. Counting letters is the test that separates a true anagram from a window with the same letters but different counts.',
  'req-overlap': 'A window can start one position after the previous one, so two answers may share letters. The search must keep every window, not skip ahead after a match. This is why the window slides one step at a time.',
  'edge-single': 'With one letter in each string, the only window is the whole text. The counts match, so index 0 is the answer. This checks that the loop includes the first and last positions.',
  'edge-pattern-longer': 'The pattern is longer than the text, so no window of that length fits. The code returns an empty list before any counting starts.',
  'edge-same-letters': 'In aabb, the window aa has the letters of p but the wrong counts, and bb has the wrong letters. Only ab matches exactly, so the answer is index 1. This is why counts must be compared, not only the letter set.',
  'edge-overlap': 'In ababa, the windows at indices 0, 1 and 2 are aba, bab and aba. Indices 0 and 2 match and overlap in two letters. Both answers must be returned, so the window cannot jump forward after a match.',
  'edge-no-match': 'The text uses none of the pattern letters, so every window has the wrong counts. No window matches, and the result is an empty list.',
  'intuition-fixed-window': 'Moving from one window to the next changes only two positions: one letter enters on the right and one leaves on the left. The rest of the window is the same, so the counts can be updated in constant time instead of recounted.',
  'intuition-count-compare': 'The alphabet has 26 lowercase letters, so comparing two count tables takes a fixed amount of work per window. Only the letters that changed matter, but comparing the whole table is still constant work for this alphabet.',
  'alt-sort-window': 'Sort the letters of each window and compare the result with the sorted pattern. This is correct, but each window costs O(m log m) to sort, which adds up over the whole text. It is clear to read but does more work than needed.',
  'alt-recount-window': 'Count the letters of each window from scratch and compare with the pattern counts. This is correct, but each window costs O(m) to rebuild. Updating the counts from the previous window avoids that repeated work.',
  'chosen-strategy': 'The code keeps one window of the pattern length and updates its counts by adding one letter and removing one letter per step. The comparison uses a fixed 26 letters. The whole text is scanned once, giving O(|s|) time and constant extra space for the counts.',
}

// Builds an authored sample run for an edge scene, which has no run of its own.
function traceFor(text) {
  return buildTrace(parseInput(text))
}

function WindowStrip({ run, frame }) {
  const s = run.input.s
  const m = run.input.p.length
  const start = frame.r === null || frame.r === undefined ? null : Math.max(0, frame.r - m + 1)
  const foundStarts = new Set(frame.result ?? [])
  return <div aria-label="Text with window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {[...s].map((letter, index) => {
      const inWindow = start !== null && index >= start && index <= frame.r
      const entering = frame.entering && frame.r === index
      const leaving = frame.leaving && frame.phase === 'shrink' && index === frame.r - m
      const found = foundStarts.has(index) && frame.r !== null && index + m - 1 <= frame.r
      const style = {
        minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
        background: leaving ? '#fee2e2' : found ? '#bbf7d0' : inWindow ? 'var(--primary)' : 'var(--surface)',
        color: inWindow && !leaving && !found ? 'var(--on-primary, #fff)' : 'var(--text)',
        outline: entering ? '2px solid var(--primary)' : 'none',
        opacity: inWindow || leaving || found || frame.r === null ? 1 : 0.55,
      }
      return <span key={index} style={style}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <span>{letter}</span>
      </span>
    })}
  </div>
}

// The pattern counts beside the window counts. A row is marked when the two counts differ.
function CountTable({ frame }) {
  return <table aria-label="Letter counts" style={{ borderCollapse: 'collapse', margin: '8px 0', fontSize: 13 }}>
    <thead><tr><th style={{ padding: '2px 8px' }}>Letter</th><th style={{ padding: '2px 8px' }}>Pattern</th><th style={{ padding: '2px 8px' }}>Window</th></tr></thead>
    <tbody>
      {frame.needCounts.map(({ letter, count }, index) => {
        const have = frame.windowCounts[index].count
        return <tr key={letter} style={{ background: have === count ? '#dcfce7' : 'transparent', color: have === count ? '#0f172a' : 'var(--text)' }}>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center' }}>{letter}</td>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center' }}>{count}</td>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center' }}>{have}</td>
        </tr>
      })}
    </tbody>
  </table>
}

// Shows one frame: the text with its window, the counts, and the verdict when the window is full.
function FrameView({ run, frame }) {
  return <section>
    <WindowStrip run={run} frame={frame} />
    <CountTable frame={frame} />
    {frame.compare && <p>{frame.compare.left.label}: {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()}: {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <p>{frame.message}</p>
  </section>
}

// Edge example drawn from an authored input. It shows the window, the start indices found, and the result.
function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES[scene.id]
  if (!example) return null
  const sample = traceFor(example.input)
  const last = sample.frames[sample.frames.length - 1]
  const finalFrame = [...sample.frames].reverse().find(frame => frame.r !== null && frame.r !== undefined)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: {example.input}</p>
    {finalFrame && <WindowStrip run={sample} frame={{ ...finalFrame, result: last.result }} />}
    <p>Result for this example: <output>{sample.result.length ? sample.result.join(', ') : 'empty list'}</output></p>
  </section>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
    {last && <WindowStrip run={run} frame={{ ...last, r: run.input.s.length - 1, phase: 'complete', entering: null, leaving: null, result: run.result }} />}
  </>
}

// One block per trace frame of the chosen decision, each showing the window and counts at that moment.
function WindowExplanation({ frames, run }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <FrameView run={run} frame={frame} />
  </li>)}</ol>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    return <WindowExplanation frames={frames} run={run} />
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-same-counts' || id === 'req-overlap' || id === 'intuition-fixed-window' || id === 'intuition-count-compare' || id === 'alt-sort-window' || id === 'alt-recount-window' || id === 'chosen-strategy') {
    const frame = run.frames.find(frame => frame.phase === 'compare' || frame.phase === 'match') ?? run.frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frame && <FrameView run={run} frame={frame} />}
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
