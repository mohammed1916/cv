// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// and each scene shows the trace frame that matches the code line being explained.

const OVERVIEW = 'The input is one non-negative integer n. The output is how many times the digit 1 is written when every whole number from 1 up to n is written out.'

// Each scene id maps to the trace phases it explains. One beat is produced per matching frame.
const PHASES_FOR_SCENE = {
  init: ['init'],
  split: ['position'],
  zero: ['zero'],
  one: ['one'],
  above: ['above'],
  shift: ['shift'],
  done: ['done', 'early'],
}

const SCENE_INTRO = {
  init: 'Set the running total to 0 and the place value to the ones place.',
  split: 'Split n around the current place into high digits, the current digit, and low digits.',
  zero: 'The current digit is 0, so only complete blocks are counted here.',
  one: 'The current digit is 1, so the complete blocks and the partial block are both counted.',
  above: 'The current digit is above 1, so one more full block is counted.',
  shift: 'Move to the next place value. The loop continues only while the place value is at most n.',
  done: 'Return the total number of digit ones.',
}

const DIGIT_BOX = {
  minWidth: 44, padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)', textAlign: 'center',
  background: 'var(--surface)', color: 'var(--text)',
}
const DIGIT_TONE = {
  high: { background: '#e0f2fe', borderColor: '#0ea5e9', color: '#0f172a' },
  cur: { background: '#fbbf24', borderColor: '#b45309', color: '#0f172a', fontWeight: 700 },
  low: { background: '#f3e8ff', borderColor: '#a855f7', color: '#0f172a' },
}

// The digits of n, one box per place. The three zones match the high, current and low split of the frame.
function DigitStrip({ n, frame }) {
  const digits = String(n).split('')
  const hasSplit = frame.high !== null && frame.cur !== null && frame.low !== null
  const placeIndex = hasSplit && frame.p ? digits.length - String(frame.p).length : -1
  return <div aria-label={`Digits of ${n}`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {digits.map((digit, index) => {
      const tone = !hasSplit ? null : index === placeIndex ? 'cur' : index < placeIndex ? 'high' : 'low'
      return <span key={index} style={{ ...DIGIT_BOX, ...(tone ? DIGIT_TONE[tone] : {}) }}>
        <span style={{ display: 'block', fontSize: 20, fontWeight: 700 }}>{digit}</span>
        <small style={{ display: 'block', fontSize: 10 }}>{`${10 ** (digits.length - 1 - index)}s place`}</small>
      </span>
    })}
  </div>
}

function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label} <output>{compare.right.value}</output>.{' '}
    {compare.verdict}
  </p>
}

function PlaceScene({ scene, run, beat }) {
  const frames = run.frames.filter(frame => (PHASES_FOR_SCENE[scene.id] || []).includes(frame.phase))
  const frame = beat?.frame ?? frames[0]
  if (!frame) return <p>This operation does not happen for the current input.</p>
  const hasSplit = frame.high !== null && frame.cur !== null && frame.low !== null
  return <>
    <p>{SCENE_INTRO[scene.id]}</p>
    <DigitStrip n={run.input} frame={frame} />
    {hasSplit && <p>
      high <strong>{frame.high}</strong> · current <strong>{frame.cur}</strong> · low <strong>{frame.low}</strong> at place <strong>{frame.p}</strong>
    </p>}
    <Compare compare={frame.compare} />
    {frame.contribution !== null && frame.contribution !== undefined && frame.phase !== 'shift' && <p>
      This place adds <output>{frame.contribution}</output> to the total.
    </p>}
    <p>Running total: <output>{frame.total}</output></p>
    {frame.contributions?.length > 0 && <div aria-label="Places counted so far" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {frame.contributions.map(entry => <span key={entry.p} style={{ padding: '2px 8px', borderRadius: 4, background: 'var(--surface)', border: '1px solid var(--border)', fontSize: 12 }}>
        place {entry.p}: +{entry.contribution}
      </span>)}
    </div>}
  </>
}

// Authored narration plus the frame's own explanation. Used by the guided journey through getLearningSteps.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') return [{ title: scene.title, narration: OVERVIEW }]
  const phases = PHASES_FOR_SCENE[scene.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: `${SCENE_INTRO[scene.id]} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run, beat }) {
  if (scene.id === 'input-output') return <>
    <p>{OVERVIEW}</p>
    <DigitStrip n={run.input} frame={{ high: null, cur: null, low: null, p: null }} />
    <p>Result for this input: <output>{run.result}</output></p>
  </>
  return <PlaceScene scene={scene} run={run} beat={beat} />
}
