// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Narration for each scene. Each beat is written in our own words.
export const SCENE_TEXT = {
  'input-output': 'The input is one object with three strings, s1, s2 and s3. The answer is true when s3 can be built by reading s1 and s2 from start to end, taking one letter at a time from either string, and each string keeps its own order.',
  'expected-answer': 'The answer is the value in the bottom-right cell of the table. It is true only when every route through the table places matching letters in s3.',
  'req-two-pieces': 'Every letter of s3 comes from exactly one of s1 or s2. Taking letters from s1 keeps s1 in order, and taking letters from s2 keeps s2 in order. Interleaving never reorders either string.',
  'check-lengths': 'Before any work, the two lengths must add up to the length of s3. If they do not, some letter has no place to come from, so the answer is false without building a table.',
  'base-start': 'The top-left cell stands for taking nothing from either string. That empty choice always produces the empty prefix of s3, so it is true and every other cell grows from it.',
  'fill-column': 'Down the first column only s1 has letters taken so far. A cell there is true when the cell above is true and the next letter of s1 matches the next letter of s3.',
  'fill-row': 'Along the first row only s2 has letters taken so far. A cell there is true when the cell to its left is true and the next letter of s2 matches the next letter of s3.',
  'fill-cell': 'Inside the table a cell can be reached in two ways. Its letter of s3 can come from s1, which uses the cell above, or from s2, which uses the cell to the left. The cell is true when either route is true and its letter matches.',
  'answer': 'The loop is finished when every cell is filled. The bottom-right cell has used all of s1 and all of s2, so its value is the answer.',
  'edge-length': 'Edge case: the lengths do not add up. Here s1 and s2 have three letters together but s3 has four, so the function returns false at once.',
  'edge-empty-piece': 'Edge case: s1 is empty. Then s3 must match s2 letter by letter, and the first row alone decides the answer.',
}

// Own inputs for scenes that need a particular shape. Used when the current run does not show that shape.
const SAMPLE_INPUT = {
  'check-lengths': { s1: 'ab', s2: 'c', s3: 'abcd' },
  'edge-length': { s1: 'ab', s2: 'c', s3: 'abcd' },
  'edge-empty-piece': { s1: '', s2: 'ba', s3: 'ba' },
  'base-start': { s1: 'ab', s2: 'cd', s3: 'acbd' },
  'fill-column': { s1: 'ab', s2: 'cd', s3: 'acbd' },
  'fill-row': { s1: 'ab', s2: 'cd', s3: 'acbd' },
  'fill-cell': { s1: 'ab', s2: 'cd', s3: 'acbd' },
  'answer': { s1: 'ab', s2: 'cd', s3: 'acbd' },
}

const PHASE_OF_SCENE = {
  'check-lengths': 'check',
  'base-start': 'base',
  'fill-column': 'column',
  'fill-row': 'row',
  'fill-cell': 'cell',
  'answer': 'done',
}

// Frames of the current run for a phase, or the frames of an own sample input when the run never reaches that phase.
function framesFor(sceneId, run) {
  const phase = PHASE_OF_SCENE[sceneId]
  const own = run?.frames?.filter(frame => frame.phase === phase) ?? []
  if (own.length) return { frames: own, input: run.input, sample: false }
  const sampleInput = SAMPLE_INPUT[sceneId]
  if (!sampleInput) return { frames: [], input: run?.input, sample: false }
  const sample = buildTrace(parseInput(JSON.stringify(sampleInput)))
  return { frames: sample.frames.filter(frame => frame.phase === phase), input: sample.input, sample: true }
}

// One beat per frame. A beat holds the frame, so the picture can show that exact table state.
export function getLearningSteps({ scene, run }) {
  if (!run && !SAMPLE_INPUT[scene.id] && !SCENE_TEXT[scene.id]) return []
  const text = SCENE_TEXT[scene.id]
  if (!PHASE_OF_SCENE[scene.id]) {
    return text ? [{ title: scene.title, narration: text }] : []
  }
  const { frames, sample } = framesFor(scene.id, run)
  const prefix = sample ? 'For a short sample input, ' : ''
  return frames.map(frame => ({
    title: scene.title,
    narration: `${prefix}${frame.why}`,
    frame,
  }))
}

const CELL = { minWidth: 30, height: 28, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, border: '1px solid var(--border)', borderRadius: 4, padding: '0 6px' }

// The dp table for one frame. The current cell is outlined, and the two cells it reads from are shaded.
function Grid({ frame, s1, s2 }) {
  if (!frame?.dp?.length) return null
  const { i, j, phase } = frame
  return <div style={{ overflow: 'auto', margin: '8px 0' }}>
    <table style={{ borderCollapse: 'separate', borderSpacing: 3, fontSize: 12 }} aria-label="Reachability table">
      <thead>
        <tr>
          <th scope="col" style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>ε</th>
          {[...s2].map((ch, col) => <th key={col} scope="col" style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>{ch}</th>)}
        </tr>
      </thead>
      <tbody>
        {frame.dp.map((row, r) => <tr key={r}>
          <th scope="row" style={{ fontFamily: 'monospace', color: 'var(--text-muted)', paddingRight: 6 }}>{r === 0 ? 'ε' : s1[r - 1]}</th>
          {row.map((value, c) => {
            const known = frame.known[r][c]
            const current = r === i && c === j
            const reads = phase === 'cell' && ((r === i - 1 && c === j) || (r === i && c === j - 1))
            const background = !known ? 'var(--surface)' : value ? '#dcfce7' : '#fee2e2'
            const style = {
              ...CELL,
              background: reads ? '#fde68a' : background,
              color: known ? (value ? '#166534' : '#991b1b') : 'var(--text-muted)',
              outline: current ? '3px solid #2563eb' : 'none',
              outlineOffset: 1,
            }
            return <td key={c} style={style} aria-label={`dp ${r},${c}: ${known ? (value ? 'true' : 'false') : 'not yet computed'}`}>
              {known ? (value ? 'T' : 'F') : '·'}
            </td>
          })}
        </tr>)}
      </tbody>
    </table>
  </div>
}

// s3 with the letter being matched now highlighted, and the letters already matched shaded.
function S3Strip({ s3, s3Index, result }) {
  return <div aria-label="s3 letters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    <span>s3:</span>
    {[...s3].map((ch, index) => {
      let background = 'var(--surface)'
      if (result !== null && result !== undefined) background = result ? '#bbf7d0' : '#fee2e2'
      else if (s3Index !== null && index === s3Index) background = '#fbbf24'
      else if (s3Index !== null && index < s3Index) background = '#dcfce7'
      return <span key={index} style={{ ...CELL, minWidth: 22, background, padding: '2px 5px' }}>{ch}</span>
    })}
  </div>
}

// The compared letters for a frame, written as a short line under the table.
function Compare({ compare }) {
  if (!compare) return null
  return <p>{compare.left.label} = <output>{String(compare.left.value)}</output> {compare.op} {compare.right.label} = <output>{String(compare.right.value)}</output>. {compare.verdict}</p>
}

function FrameView({ frame, input }) {
  const s1 = input?.s1 ?? ''
  const s2 = input?.s2 ?? ''
  const s3 = input?.s3 ?? ''
  return <>
    <S3Strip s3={s3} s3Index={frame.s3Index} result={frame.phase === 'done' ? frame.result : null} />
    {frame.dp?.length > 0 && <Grid frame={frame} s1={s1} s2={s2} />}
    <Compare compare={frame.compare} />
    {frame.phase === 'cell' && <p>From above: <output>{String(frame.fromTop)}</output>. From left: <output>{String(frame.fromLeft)}</output>.</p>}
    <p>{frame.message}</p>
    {frame.phase === 'done' && <div style={{ padding: '8px 10px', borderRadius: 6, fontWeight: 700, background: frame.result ? '#dcfce7' : '#fee2e2', color: frame.result ? '#166534' : '#991b1b' }}>
      {frame.result ? 'Interleaving' : 'Not an interleaving'}
    </div>}
  </>
}

// Renders the picture for one beat. Without a beat, it shows the narration and the run's table at the end.
export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (beat?.frame) return <>
    <p>{beat.narration}</p>
    <FrameView frame={beat.frame} input={framesFor(id, run).input ?? run?.input} />
  </>

  if (PHASE_OF_SCENE[id]) {
    const { frames, input } = framesFor(id, run)
    const last = frames[frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {last ? <FrameView frame={last} input={input} /> : <p>This step does not run for the current input.</p>}
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <p>Result for the current input: <output>{String(run.result)}</output></p>}
  </>

  if (id === 'edge-length' || id === 'edge-empty-piece') {
    const sample = buildTrace(parseInput(JSON.stringify(SAMPLE_INPUT[id])))
    const finalFrame = sample.frames[sample.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>Sample: s1 = "{SAMPLE_INPUT[id].s1 || 'empty'}", s2 = "{SAMPLE_INPUT[id].s2 || 'empty'}", s3 = "{SAMPLE_INPUT[id].s3}".</p>
      <FrameView frame={finalFrame} input={sample.input} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
