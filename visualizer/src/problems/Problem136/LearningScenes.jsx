// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are local to this folder: input-output, impl-start, impl-loop, impl-xor, impl-done.

const SCENE_TEXT = {
  'input-output': 'The input is an object with one field, nums, holding a list of integers. Exactly one value appears once and every other value appears exactly twice. The answer is that single value.',
}

const IMPLEMENTATION_LINES = {
  'impl-start': 2,
  'impl-loop': 3,
  'impl-xor': 4,
  'impl-done': 5,
}

const LEADS = {
  'impl-start': 'Set the accumulator to 0 before reading any value, because 0 does not change a number under XOR.',
  'impl-loop': 'Read the next value and check whether an earlier copy of it is still waiting in the accumulator.',
  'impl-xor': 'Apply result ^= value, which flips every bit the value has set.',
  'impl-done': 'Return the accumulator after the loop ends, because only the single value is left.',
}

// Makes sure a sentence from the trace ends with punctuation so the narration reads as separate sentences.
const sentence = text => (/[.!?]$/.test(text) ? text : `${text}.`)

const frameLine = frame => frame.activeLine

function framesFor(sceneId, run) {
  const line = IMPLEMENTATION_LINES[sceneId]
  if (!line || !run?.frames) return []
  return run.frames.filter(frame => frameLine(frame) === line)
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (SCENE_TEXT[scene.id]) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  if (!LEADS[scene.id] || !run) return []
  return framesFor(scene.id, run).map(frame => ({
    title: scene.title,
    narration: `${sentence(LEADS[scene.id])} ${sentence(frame.message ?? frame.why ?? '')}`,
    frame,
  }))
}

const CELL = {
  base: { width: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 0', borderRadius: 6, border: '1px solid var(--border)' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  cancel: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  set: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, borderColor: 'var(--primary)' },
}

// Pairs each column with the bit action it causes, so cancelled bits are drawn in the highlight colour.
function bitColumns(frame) {
  const width = frame.bitWidth ?? frame.resultBin?.length ?? 0
  const prev = (frame.prevResultBin ?? '').padStart(width, '0')
  const num = frame.currentNumBin ? frame.currentNumBin.padStart(width, '0') : null
  const result = (frame.resultBin ?? '').padStart(width, '0')
  return Array.from({ length: width }, (_, column) => {
    const p = prev[column]
    const n = num ? num[column] : '0'
    const action = p === '1' && n === '1' ? 'cancel' : p === '0' && n === '1' ? 'set' : 'plain'
    return { p, n, r: result[column], action }
  })
}

function BitRow({ label, bits, pick }) {
  return <div style={{ display: 'flex', gap: 3, alignItems: 'center', margin: '4px 0' }}>
    <span style={{ minWidth: 110, fontFamily: 'monospace' }}>{label}</span>
    {bits.map((cell, column) => {
      const bit = pick(cell)
      const style = cell.action === 'cancel' ? CELL.cancel : cell.action === 'set' ? CELL.set : CELL.plain
      return <span key={column} style={{ ...CELL.base, ...style }}>{bit}</span>
    })}
  </div>
}

function XorPicture({ frame }) {
  const bits = bitColumns(frame)
  const cancelled = bits.filter(cell => cell.action === 'cancel').length
  const pair = frame.activePair
  return <figure aria-label="Bitwise XOR of the accumulator and the current value" style={{ margin: '8px 0' }}>
    <BitRow label={`result ${frame.prevResult}`} bits={bits} pick={cell => cell.p} />
    <BitRow label={`value ${frame.currentNum ?? '-'}`} bits={bits} pick={cell => cell.n} />
    <BitRow label={`new ${frame.result}`} bits={bits} pick={cell => cell.r} />
    <figcaption>
      {frame.currentNum == null
        ? 'No value is read in this step.'
        : pair
          ? `Both copies of ${frame.currentNum} are present, at indices ${pair.firstIndex} and ${pair.secondIndex}, so ${cancelled} bit(s) cancel to 0.`
          : `${bits.filter(cell => cell.action === 'set').length} bit(s) switch on, and the value waits for a partner.`}
    </figcaption>
  </figure>
}

function FramePicture({ frame, scene }) {
  if (scene.id === 'impl-xor') return <XorPicture frame={frame} />
  if (scene.id === 'impl-done') return <p aria-label="Final accumulator">The accumulator holds <strong>{frame.singleVal ?? frame.result}</strong> ({frame.resultBin}).</p>
  if (scene.id === 'impl-start') return <p aria-label="Starting accumulator">result = 0 (binary {frame.resultBin})</p>
  return <p aria-label="Loop step">
    Current value {frame.currentNum} (binary {frame.currentNumBin}). Accumulator is {frame.result}.
  </p>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!scene) return null
  if (SCENE_TEXT[scene.id]) {
    return <figure aria-label="Problem summary" style={{ margin: '8px 0' }}>
      <p>nums: {run ? JSON.stringify(run.input?.nums ?? run.nums ?? []) : 'the current input'}</p>
    </figure>
  }
  const frames = beat?.frame ? [beat.frame] : framesFor(scene.id, run)
  if (!frames.length) return null
  // Show the chosen beat, or the first frame of the scene when no beat is given.
  const frame = frames[0]
  return <div>
    <FramePicture frame={frame} scene={scene} />
  </div>
}
