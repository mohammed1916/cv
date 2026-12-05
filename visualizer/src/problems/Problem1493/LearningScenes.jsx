// Scenes for the guided story. Pictures come from the run's input and frames (snapshot.bestWindow), or from the fixed edge inputs.
import { buildTrace } from './algorithm.js'

export { getLearningSteps } from './learningSteps.js'

const SUCCESS = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const WARNING = 'color-mix(in srgb, var(--warning) 40%, var(--surface2))'
const CHIP = { fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }

// The window [l, r] a snapshot describes, or null before the first index.
function windowOf(snapshot) {
  return snapshot && snapshot.right >= 0 ? [Math.max(snapshot.left, 0), snapshot.right] : null
}

// The best window recorded by the final frame of a run.
function bestWindowOf(run) {
  const frames = run?.frames ?? []
  return frames[frames.length - 1]?.snapshot?.bestWindow ?? null
}

function zerosIn(nums, [l, r]) {
  return nums.slice(l, r + 1).filter(value => value === 0).length
}

// The element the single deletion removes: the zero inside the window, otherwise the window's right end.
function deletionFor(nums, span) {
  if (!span) return nums.length ? 0 : -1
  const zero = nums.findIndex((value, i) => i >= span[0] && i <= span[1] && value === 0)
  return zero >= 0 ? zero : span[1]
}

function longestAfter(nums, skip) {
  let run = 0
  let longest = 0
  nums.forEach((value, i) => {
    if (i === skip) return
    run = value === 1 ? run + 1 : 0
    longest = Math.max(longest, run)
  })
  return longest
}

// Maximal runs of ones, split by zeros. Adjacent zeros give a run of length 0.
function runsOf(nums) {
  const runs = []
  let start = 0
  nums.forEach((value, i) => {
    if (value === 0) {
      runs.push({ start, length: i - start })
      start = i + 1
    }
  })
  runs.push({ start, length: nums.length - start })
  return runs
}

// The input as a row of cells. The window is shaded, a zero inside it is warmer, and the edges and any removed or dropped element are tagged.
function Strip({ nums, span = null, deleted = -1, dropped = -1, label = 'Binary values', caption }) {
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {nums.map((value, i) => {
        const inside = span !== null && i >= span[0] && i <= span[1]
        const tags = []
        if (span && i === span[0]) tags.push('l')
        if (span && i === span[1]) tags.push('r')
        if (i === deleted) tags.push('del')
        if (i === dropped) tags.push('out')
        let background = 'var(--surface)'
        if (i === deleted) background = 'var(--surface2)'
        else if (inside) background = value === 0 ? WARNING : SUCCESS
        return <div key={i} data-index={i} style={{
          width: 40, textAlign: 'center', fontFamily: 'monospace', padding: '6px 0 2px', boxSizing: 'border-box', color: 'var(--text)',
          background,
          border: `${span && i === span[1] ? 2 : 1}px solid ${span && i === span[1] ? 'var(--text)' : 'var(--border)'}`,
          opacity: span !== null && !inside && i !== deleted ? 0.5 : 1,
        }}>
          <div style={{ textDecoration: i === deleted ? 'line-through' : 'none' }}>{value}</div>
          <small>{i}</small>
          <div style={{ height: 14, fontWeight: 700, fontSize: 11 }}>{tags.join(' ')}</div>
        </div>
      })}
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

// Runs of ones as chips, with the zeros between them shown as separators.
function RunChips({ nums }) {
  const runs = runsOf(nums)
  const items = []
  runs.forEach((run, k) => {
    if (k > 0) items.push(<span key={`zero-${k}`} style={{ ...CHIP, background: WARNING }}>0</span>)
    items.push(<span key={`run-${k}`} style={CHIP}>{run.length} <small>from index {run.start}</small></span>)
  })
  return <div aria-label="Runs of ones" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>{items}</div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const narration = beat?.narration ?? ''
  const nums = run?.input?.nums ?? []
  const span = bestWindowOf(run)
  const text = <p>{narration}</p>

  if (beat?.example) {
    const exampleNums = beat.example.nums
    const trace = buildTrace({ nums: exampleNums })
    const exampleSpan = bestWindowOf(trace)
    return <>
      {text}
      <Strip nums={exampleNums} span={exampleSpan} deleted={deletionFor(exampleNums, exampleSpan)} label="Edge example"
        caption={`The marked element is deleted. The longest run of ones that remains is ${trace.result}.`} />
      <output aria-label="Answer for this example">Answer for this example: {trace.result}</output>
    </>
  }

  if (beat?.step) {
    const { snapshot, phase } = beat.step
    const current = windowOf(snapshot)
    const dropped = phase === 'shrink' ? snapshot.left - 1 : -1
    return <>
      {text}
      <Strip nums={nums} span={current} dropped={dropped} label="Window in the input"
        caption={current ? `Window [${current[0]}, ${current[1]}] holds ${snapshot.zeros} zero(s). Best so far: ${snapshot.best}.` : 'The window is empty before the first index.'} />
    </>
  }

  switch (id) {
    case 'input-output':
      return <>{text}<Strip nums={nums} label="Input values" caption={`Answer for the current input: ${run?.result ?? 0}.`} /></>

    case 'goal':
      return <>{text}<Strip nums={nums} span={span} label="Longest stretch of ones"
        caption={`The highlighted stretch is the longest run that survives the deletion, so the answer is ${run?.result ?? 0}.`} /></>

    case 'delete-exactly-one': {
      const deleted = deletionFor(nums, span)
      return <>{text}<Strip nums={nums} span={span} deleted={deleted} label="One deletion"
        caption={`The marked element is removed even when no zero is present. The answer is ${run?.result ?? 0}.`} /></>
    }

    case 'window-holds-one-zero':
      return <>{text}<Strip nums={nums} span={span} label="Window with at most one zero"
        caption={span ? `The window holds ${zerosIn(nums, span)} zero(s), so the one deletion can repair it.` : 'No window with a one is found for this input.'} /></>

    case 'length-minus-one': {
      const length = span ? span[1] - span[0] + 1 : 0
      return <>{text}<Strip nums={nums} span={span} label="Window length"
        caption={span ? `Window length ${length}. After one forced deletion, ${length - 1} ones remain.` : 'No window is recorded for this input, so the answer is 0.'} /></>
    }

    case 'shrink-on-second-zero': {
      const shrink = (run?.frames ?? []).find(frame => frame.phase === 'shrink')
      if (!shrink) return <>{text}<p>No window in this input ever holds two zeros, so the left edge never has to move for this reason.</p>
        <Strip nums={nums} span={span} label="Input without a shrink" /></>
      return <>{text}<Strip nums={nums} span={windowOf(shrink.snapshot)} dropped={shrink.snapshot.left - 1} label="First shrink"
        caption={`${shrink.message} The left edge has moved past index ${shrink.snapshot.left - 1}.`} /></>
    }

    case 'brute-force':
      return <>{text}<ol aria-label="Each deletion">
        {nums.map((_, d) => <li key={d}>
          <Strip nums={nums} deleted={d} label={`Delete index ${d}`} caption={`Delete index ${d}: the longest run of ones left is ${longestAfter(nums, d)}.`} />
        </li>)}
      </ol></>

    case 'run-lengths': {
      const runs = runsOf(nums)
      const sums = runs.slice(0, -1).map((run, k) => run.length + runs[k + 1].length)
      return <>{text}<RunChips nums={nums} />
        <p>{sums.length ? `Joining the runs on each side of a zero gives ${sums.join(', ')}.` : 'There is no zero, so the whole list is one run.'}</p></>
    }

    case 'recount-window': {
      const records = (run?.frames ?? []).filter(frame => frame.phase === 'record')
      return <>{text}<ol aria-label="Recounted windows">
        {records.map((frame, k) => {
          const window = windowOf(frame.snapshot)
          return <li key={k}>Window [{window[0]}, {window[1]}] recounted from scratch: {zerosIn(nums, window)} zero(s).</li>
        })}
      </ol></>
    }

    case 'chosen-window':
      return <>{text}<Strip nums={nums} span={span} label="Best window kept by the slide"
        caption={span ? `The window moves only forward. Its zero count is ${zerosIn(nums, span)}, tracked as the edges move.` : 'No window is recorded for this input.'} /></>

    default:
      return <>{text}{nums.length > 0 && <Strip nums={nums} span={span} label="Current input" />}</>
  }
}
