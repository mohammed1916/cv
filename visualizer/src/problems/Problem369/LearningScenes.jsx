// Guided-story scenes for Problem 369. Every picture is drawn from the frames of buildTrace,
// so each scene shows the same digits and pointers that the matching code line changes.
import { buildTrace, parseInput } from './algorithm.js'

// Scene order for the story. Each implementation scene shows the frames of one code phase.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'impl-start', title: 'Sentinel before the head' },
  { id: 'impl-scan', title: 'Scan each digit' },
  { id: 'impl-anchor', title: 'Remember the anchor' },
  { id: 'impl-increment', title: 'Add one at the anchor' },
  { id: 'impl-zero', title: 'Zero the suffix' },
  { id: 'impl-finish', title: 'Return the list' },
  { id: 'edge-all-nines', title: 'All nines' },
  { id: 'edge-carry-stops', title: 'Carry stops early' },
]

// Authored edge inputs. These are our own digit lists, not statement examples.
const EDGE_INPUTS = {
  'edge-all-nines': [9, 9, 9],
  'edge-carry-stops': [4, 2, 9, 9],
}

const PHASE_TO_SCENE = {
  start: 'impl-start',
  scan: 'impl-scan',
  anchor: 'impl-anchor',
  increment: 'impl-increment',
  zero: 'impl-zero',
  finish: 'impl-finish',
}

const SCENE_TEXT = {
  'input-output': 'The input is a linked list of decimal digits, most significant first. The output is the same list with the value increased by one. A new leading 1 is added only when every digit was 9.',
  'impl-start': 'A singly linked list cannot step backwards, so we add a sentinel 0 in front of the head. If the carry reaches the front, the sentinel becomes the new leading digit.',
  'impl-scan': 'We walk from the head to the tail once. Each digit is compared with 9, because only a digit that is not 9 can absorb the carry.',
  'impl-anchor': 'A digit that is not 9 becomes the anchor. We keep the latest one, because every digit after it is 9 and will be cleared.',
  'impl-increment': 'After the scan, the anchor is the last digit that is not 9. Adding one there is where the carry stops.',
  'impl-zero': 'The digits after the anchor were all 9, so the carry turned them into 0. We clear them one by one.',
  'impl-finish': 'The list now holds the answer. If the sentinel became 1, it is returned as the new head; otherwise we return the node after the sentinel.',
  'edge-all-nines': 'With all digits 9, no digit is an anchor except the sentinel. The sentinel becomes 1, and every digit is cleared to 0.',
  'edge-carry-stops': 'In 4299, the last non-9 digit is the 2. Adding one there makes it 3, and the two 9s after it become 0. The leading 4 is never touched.',
}

// Frames for one scene. Edge scenes use their own short run; the rest use the frames of the current run.
function framesFor(sceneId, run) {
  if (EDGE_INPUTS[sceneId]) return buildTrace(EDGE_INPUTS[sceneId]).frames
  if (!run) return []
  return run.frames.filter(frame => PHASE_TO_SCENE[frame.phase] === sceneId)
}

// One beat per frame of the scene. Each beat keeps the frame so the picture matches the code line.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'input-output') return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  const frames = framesFor(scene.id, run)
  if (!frames.length) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

const NODE = {
  base: { width: 40, height: 40, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', color: 'var(--text)', fontFamily: 'monospace', fontWeight: 700 },
  anchor: { background: '#fde68a', borderColor: '#b45309', color: '#0f172a' },
  cursor: { outline: '2px solid #0ea5e9' },
  zero: { background: '#e0f2fe', borderColor: '#0ea5e9', color: '#0f172a' },
  sentinel: { borderStyle: 'dashed', color: 'var(--text-muted)' },
  grown: { background: '#bbf7d0', borderColor: '#16a34a', color: '#0f172a' },
}

const TAG = { fontSize: 11, color: '#b45309', minHeight: 14 }

// Draws the chain from sentinel to tail. The frame supplies the digits and pointers.
function Chain({ frame, label }) {
  const zeroed = new Set(frame.zeroed ?? [])
  const sentinelStyle = { ...NODE.base, ...NODE.sentinel, ...(frame.sentinelVal === 1 ? NODE.grown : {}), ...(frame.anchor === -1 ? NODE.anchor : {}) }
  return <div role="list" aria-label={label} style={{ display: 'flex', alignItems: 'flex-end', gap: 4, flexWrap: 'wrap', padding: '14px 4px 4px' }}>
    <div role="listitem" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div style={sentinelStyle}>{frame.sentinelVal}</div>
      <span style={TAG}>sentinel</span>
    </div>
    {frame.list.map(entry => {
      const isAnchor = frame.anchor === entry.id
      const isCursor = frame.cursor === entry.id
      const style = { ...NODE.base, ...(zeroed.has(entry.id) ? NODE.zero : {}), ...(isAnchor ? NODE.anchor : {}), ...(isCursor ? NODE.cursor : {}) }
      return <div key={entry.id} role="listitem" style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
        <span aria-hidden="true" style={{ color: 'var(--text-muted)', paddingBottom: 12 }}>→</span>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={style}>{entry.val}</div>
          <span style={TAG}>{isAnchor ? 'anchor' : isCursor ? 'scan' : ''}</span>
        </div>
      </div>
    })}
    <span style={{ fontSize: 12, color: 'var(--text-muted)', paddingBottom: 12 }}>null</span>
  </div>
}

// Shows the comparison the scan makes at this digit, when the frame has one.
function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Digit comparison">Digit {compare.left.value} {compare.op} {compare.right.value}. {compare.verdict}</p>
}

export default function LearningScenes({ scene, run, beat }) {
  if (scene.id === 'input-output') {
    const digits = run ? run.input : null
    return <div>
      <p>{digits ? `Input digits: ${digits.join('')}` : 'Enter digits to see them as a list.'}</p>
      {run && <p>Output digits: <output>{run.result.join('')}</output></p>}
    </div>
  }

  const frame = beat?.frame ?? framesFor(scene.id, run)[0]
  if (!frame) return <p><em>This step does not apply to the current input.</em></p>

  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <Chain frame={frame} label="Linked digits from head to tail" />
    <Compare compare={frame.compare} />
    {frame.why && <p>{frame.why}</p>}
    {frame.result && <p><strong>Result digits: {frame.result.join('')}</strong></p>}
  </div>
}
