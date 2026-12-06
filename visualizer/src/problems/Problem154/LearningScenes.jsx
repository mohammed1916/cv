// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Scene ids and the trace phase each one shows. Shared wiring uses these ids.
const SCENE_PHASE = {
  'input-output': null,
  'window-start': 'init',
  'probe-middle': 'calc_mid',
  'go-right': 'go_right',
  'go-left': 'go_left',
  'drop-equal-end': 'shrink',
  'result': 'done',
}

// Authored sample runs used when the current input never reaches a phase.
// [3,3,1,3] is a rotated sorted array whose right end equals the middle value.
// [5,6,0,1,2] is a rotated sorted array where the middle is below the right end.
const SAMPLES = {
  shrink: '[3,3,1,3]',
  go_left: '[5,6,0,1,2]',
  go_right: '[3,3,1,3]',
}

const SCENE_TEXT = {
  'input-output': 'The input is a non-decreasing array that was rotated, and it may contain repeated values. The output is its smallest value. Duplicates are the hard part because they can hide where the rotation happened.',
  'window-start': 'The search keeps a window from index lo to index hi. It starts as the whole array, because the drop could be anywhere. Positions outside the window are dimmed and no longer matter.',
  'probe-middle': 'The middle index is the average of lo and hi, rounded down. Its value is compared with the value at hi, the right end of the window. That comparison tells which side of mid holds the drop.',
  'go-right': 'The middle value is larger than the right end, so the drop lies strictly to the right of mid. Setting lo to mid plus one discards the left half and everything up to mid.',
  'go-left': 'The middle value is smaller than the right end, so the right part is in order and mid is not past the drop. Setting hi to mid keeps mid in the window, because it may be the minimum.',
  'drop-equal-end': 'The middle equals the right end, so the drop could be hidden on either side. Removing only the right end by one step keeps the value that is still at mid, so no minimum is lost.',
  'result': 'The loop stops when lo equals hi, so the window holds one value. That value is the smallest one, and it is the answer.',
}

const SCENE_TITLE = {
  'input-output': 'Input and output',
  'window-start': 'Start the window',
  'probe-middle': 'Probe the middle',
  'go-right': 'Move lo right',
  'go-left': 'Move hi to mid',
  'drop-equal-end': 'Drop an equal end',
  'result': 'Result',
}

// Finds the frame for a phase in the current run, or in an authored sample when the run lacks it.
function pickFrame(run, phase) {
  const own = run?.frames?.find(frame => frame.phase === phase)
  if (own) return { nums: run.input, frame: own, sample: false }
  const key = SAMPLES[phase]
  if (!key) return null
  const sample = buildTrace(parseInput(key))
  return { nums: sample.input, frame: sample.frames.find(frame => frame.phase === phase), sample: true }
}

// The array as cells. Indices outside lo..hi are dimmed; lo, mid and hi are labelled.
function WindowCells({ nums, frame, done }) {
  const { lo, hi, mid } = frame
  return <div aria-label="Array window" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const inside = index >= lo && index <= hi
      const isResult = done && index === lo
      const labels = [
        index === lo && !done ? 'lo' : null,
        index === mid ? 'mid' : null,
        index === hi && !done ? 'hi' : null,
      ].filter(Boolean).join(' ')
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 40 }}>
        <span style={{
          width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 700,
          borderRadius: 6, border: isResult ? '3px solid #16a34a' : index === mid ? '2px solid #f97316' : '1px solid var(--border)',
          background: isResult ? '#dcfce7' : index === mid ? '#ffedd5' : 'var(--surface)', color: isResult || index === mid ? '#0f172a' : 'var(--text)',
          opacity: inside ? 1 : 0.35,
        }}>{value}</span>
        <small style={{ color: 'var(--text-muted)' }}>{index}</small>
        <small style={{ minHeight: 18, fontWeight: 700 }}>{labels}</small>
      </div>
    })}
  </div>
}

// The comparison that decides the step, written as plain values.
function Comparison({ frame }) {
  if (!frame.compare) return null
  const { left, right, op } = frame.compare
  return <p aria-label="Comparison"><output>nums[mid] = {left.value}</output> {op} <output>nums[hi] = {right.value}</output></p>
}

function PhaseScene({ run, phase, sceneId }) {
  const picked = pickFrame(run, phase)
  if (!picked) return <p>{SCENE_TEXT[sceneId]}</p>
  const { nums, frame, sample } = picked
  const done = phase === 'done'
  return <>
    <p>{SCENE_TEXT[sceneId]}</p>
    {sample && <p><small>This picture uses a separate sample, because the current input does not reach this step.</small></p>}
    <WindowCells nums={nums} frame={frame} done={done} />
    <Comparison frame={frame} />
    <p>{frame.message}</p>
    {done && <p>Minimum = <output>{frame.result}</output></p>}
  </>
}

function InputOutput({ run }) {
  const nums = run?.input ?? []
  return <>
    <p>{SCENE_TEXT['input-output']}</p>
    <div aria-label="Input array" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
      {nums.map((value, index) => <span key={index} style={{ width: 40, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, padding: '8px 0', border: '1px solid var(--border)', borderRadius: 6 }}>{value}</span>)}
    </div>
    {run?.result !== undefined && <p>Result for the current input: <output>{run.result}</output></p>}
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'input-output') return <InputOutput run={run} />
  if (id in SCENE_PHASE && SCENE_PHASE[id]) return <PhaseScene run={run} phase={SCENE_PHASE[id]} sceneId={id} />
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// One beat per scene. Narration is the authored text, followed by the frame's own message when there is one.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const phase = SCENE_PHASE[scene.id]
  const frame = phase ? run.frames?.find(item => item.phase === phase) : null
  const narration = frame?.message ? `${text} ${frame.message}` : text
  return [{ title: SCENE_TITLE[scene.id] ?? scene.title, narration, frame: frame ?? undefined }]
}
