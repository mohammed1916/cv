// Guided-story scenes for Count Numbers with Unique Digits. Each scene is one line of the pseudocode,
// and it draws the frames the run produces on that line, using the counts stored in those frames.
import { buildTrace, parseInput } from './algorithm.js'

// The scene ids match the pseudocode lines in code (line 1 is the header). Lines 4 and 5 are part of the line 3 setup.
const LINE_SCENES = [
  { id: 'line-2-zero-check', line: 2, title: 'Is n equal to 0?' },
  { id: 'line-3-start', line: 3, title: 'Start the count at the 1-digit numbers' },
  { id: 'line-6-loop', line: 6, title: 'Loop over each longer length' },
  { id: 'line-7-multiply', line: 7, title: 'Multiply by the choices for the new place' },
  { id: 'line-8-add', line: 8, title: 'Add this length to the running count' },
  { id: 'line-9-shrink', line: 9, title: 'Use up one digit' },
  { id: 'line-10-return', line: 10, title: 'Return the total' },
]

const SCENE_BY_ID = Object.fromEntries(LINE_SCENES.map(scene => [scene.id, scene]))

// Authored inputs (not taken from the problem statement). Used only when a run never reaches a line.
const FALLBACK_INPUT = '3'
const FALLBACK_BY_LINE = {
  2: '0',
}

// Narration for each line. Each one says what the line does with the numbers it has so far.
export const SCENE_TEXT = {
  'line-2-zero-check': 'The first check asks whether n is 0. Only the number 0 fits in a range of one value, so the answer is 1 and the loop is skipped.',
  'line-3-start': 'The count starts with the numbers 0 to 9, because each of them is a single digit and so has no repeats. The two working values are set up next: nine digits can start a longer number, and nine are still free for the second place.',
  'line-6-loop': 'The loop visits each length from 2 up to n. For each length, the new place can use only the digits not already placed, so the number of choices shrinks as the length grows.',
  'line-7-multiply': 'Every number with unique digits one place shorter can be extended by any of the free digits. The number of unique-digit numbers of this length is the previous count multiplied by those choices.',
  'line-8-add': 'The numbers of this length are new, so they join the running count. Nothing counted earlier is counted again.',
  'line-9-shrink': 'The next place can no longer use the digit that was just placed on this path, so the choices for it drop by one. That is why the choices fall from 9 to 8 to 7 and so on.',
  'line-10-return': 'The loop has added every length up to n, so the running count is the answer. It counts every number from 0 up to 10 to the power n that has no repeated digit.',
}

// Returns the frames that run on one pseudocode line. If the run never reaches that line, uses an authored input.
function framesFor(run, line) {
  const own = run.frames.filter(frame => frame.activeLine === line)
  if (own.length) return { frames: own, sampleInput: null }
  const sample = FALLBACK_BY_LINE[line] ?? FALLBACK_INPUT
  const fallback = buildTrace(parseInput(sample))
  return { frames: fallback.frames.filter(frame => frame.activeLine === line), sampleInput: sample }
}

// Ten digit tiles. The first `used` digits are greyed out. The picture counts digits, so which digits are used is not the point.
function DigitStrip({ used }) {
  return <div aria-label={`${used} digits used, ${10 - used} free`} style={{ display: 'flex', gap: 3, flexWrap: 'wrap', margin: '8px 0' }}>
    {Array.from({ length: 10 }, (_, digit) => {
      const taken = digit < used
      return <span key={digit} style={{
        width: 28, textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, padding: '3px 0',
        border: '1px solid var(--border)',
        background: taken ? 'var(--surface)' : 'var(--primary)',
        color: taken ? 'var(--text)' : 'var(--on-primary, #fff)',
        opacity: taken ? 0.4 : 1,
      }}>{digit}</span>
    })}
  </div>
}

// One column per place. Each column shows how many choices that place has in this frame.
function PlaceChoices({ positions }) {
  if (!positions.length) return <p><em>No places yet: only the number 0 is considered.</em></p>
  return <div aria-label="Choices for each place" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {positions.map((choices, index) => <span key={index} style={{
      minWidth: 64, textAlign: 'center', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)',
      background: 'var(--surface)', color: 'var(--text)', display: 'inline-flex', flexDirection: 'column',
    }}>
      <strong>{choices}</strong>
      <small>place {index + 1}</small>
    </span>)}
  </div>
}

// Horizontal bar: the count so far as a share of the final answer, with the newest group drawn in a second colour.
function CountBar({ total, before, added, final }) {
  const scale = Math.max(final, 1)
  const oldPct = (before / scale) * 100
  const newPct = (added / scale) * 100
  return <div role="img" aria-label={`Count ${before + added} of ${final}`} style={{ display: 'flex', height: 18, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)', margin: '8px 0' }}>
    <span style={{ width: `${oldPct}%`, background: 'var(--surface)' }} />
    {added > 0 && <span style={{ width: `${newPct}%`, background: 'var(--primary)' }} />}
  </div>
}

// One frame of the line: what the line does now, and the numbers it works with.
function FrameBeat({ frame, final }) {
  const previous = frame.uniqueDigits && frame.multiplier ? frame.uniqueDigits / frame.multiplier : null
  return <li>
    <p><strong>{frame.message}</strong></p>
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}: {frame.compare.verdict}</p>}
    {frame.phase === 'init' && frame.length === 1 && <>
      <p>Start: all ten 1-digit numbers are counted, so count = 10, uniqueDigits = 9 and available = 9.</p>
      <DigitStrip used={0} />
    </>}
    {frame.phase === 'choose' && <>
      <p>Length {frame.length}: {frame.length - 1} digit{frame.length - 1 === 1 ? '' : 's'} already placed, {frame.multiplier} free for the new place.</p>
      <DigitStrip used={10 - frame.multiplier} />
      <PlaceChoices positions={frame.positions} />
    </>}
    {frame.phase === 'multiply' && <>
      <p>{previous} × {frame.multiplier} = <output>{frame.uniqueDigits}</output> numbers of length {frame.length} with unique digits.</p>
      <PlaceChoices positions={frame.positions} />
    </>}
    {frame.phase === 'add' && <>
      <p>{frame.count - frame.uniqueDigits} + {frame.uniqueDigits} = <output>{frame.count}</output></p>
      <CountBar total={final} before={frame.count - frame.uniqueDigits} added={frame.uniqueDigits} final={final} />
    </>}
    {frame.phase === 'shrink' && <>
      <p>Free digits for the next place: <output>{frame.available}</output></p>
      <DigitStrip used={10 - frame.available} />
    </>}
    {frame.phase === 'done' && <>
      <p>Total: <output>{frame.count}</output></p>
      {frame.length > 0 && <CountBar total={final} before={frame.count} added={0} final={final} />}
    </>}
    {frame.why && <p>{frame.why}</p>}
  </li>
}

export function getLearningSteps({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info || !run) return []
  const { frames } = framesFor(run, info.line)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[info.id]} ${frame.why ?? frame.message}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info) return <p>{scene.title}</p>
  if (!run) return <p>No valid input.</p>
  const { frames, sampleInput } = framesFor(run, info.line)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    {sampleInput && <p><em>This input never reaches this line, so the example below uses an authored input: n = {sampleInput}.</em></p>}
    <ol>{frames.map((frame, index) => <FrameBeat key={index} frame={frame} final={run.result} />)}</ol>
  </>
}

export { LINE_SCENES }
