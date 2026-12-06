// Guided-story scenes for Stock with Transaction Fee. Every picture is a frame produced by buildTrace,
// so the price strip, the cash/hold table and the sell/buy comparison match the solver exactly.
import MatrixGrid from '../../components/shared/MatrixGrid'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json has no scene list, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are maximising' },
  { id: 'intuition-two-states', title: 'Why two numbers per day are enough' },
  { id: 'day-zero', title: 'Day 0: the only choices are buy or stay out' },
  { id: 'sell-day', title: 'A sell day: hold + price - fee beats cash' },
  { id: 'buy-day', title: 'A buy day: cash - price beats the old hold' },
  { id: 'wait-day', title: 'A wait day: both states carry over' },
  { id: 'done', title: 'Read the answer from the cash state' },
  { id: 'edge-falling-prices', title: 'Prices only fall: never trade' },
  { id: 'edge-single-day', title: 'A single price: nothing to sell into' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We get a list of daily share prices and a fixed charge paid each time a share is sold. We may trade as often as we like, but we can own at most one share at a time, so a new purchase must wait until the previous share is sold. The goal is the largest total profit after all fees.',
  'intuition-two-states': 'Reason first: at the end of any day we are in exactly one of two situations, owning no share or owning one. For each situation we only need the best profit reachable so far: call them cash and hold. Tomorrow, cash can come from staying out or from selling the held share (paying the fee); hold can come from keeping the share or from buying with cash. Both new values are computed from yesterday\'s pair before either is overwritten, so a buy and a sell can never be chained on the same day.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-falling-prices': { input: { prices: [9, 7, 4, 2], fee: 1 }, result: 0 },
  'edge-single-day': { input: { prices: [6], fee: 2 }, result: 0 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const price = (run, frame) => run?.input?.prices?.[frame.day]

function compareText(compare) {
  if (!compare) return ''
  return `${compare.left.label} ${compare.left.value} ${compare.op} ${compare.right.label} ${compare.right.value}: ${compare.verdict}`
}

// Narration combines the trace's own reason (frame.why) with the state pair the frame records.
function narrate(frame, run) {
  const cash = frame.cashRow[frame.day]
  const hold = frame.holdRow[frame.day]
  if (frame.phase === 'start') return `${frame.message} So the table starts with cash ${cash} and hold ${hold}. Every later day repeats the same two comparisons.`
  if (frame.phase === 'done') return `${frame.why} A leftover share would only be worth less than selling it, which is why hold (${hold}) is not used.`
  return `${frame.why} After day ${frame.day} (price ${price(run, frame)}): cash ${cash}, hold ${hold}.`
}

function beatsFor(frames, run, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame, ...extra }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, result } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== result) throw new Error(`Edge scene ${id} expects ${result}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, trace, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), run, title)
  switch (id) {
    case 'day-zero': return pick(f => f.phase === 'start')
    case 'sell-day': return pick(f => f.phase === 'sell')
    case 'buy-day': return pick(f => f.phase === 'buy')
    case 'wait-day': return pick(f => f.phase === 'wait')
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, run, title)
  }
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const source = beat.run ?? run
  const prices = source?.input?.prices ?? []
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    <IndexedSequence label="prices by day" length={prices.length} active={frame.day}
      valueAt={i => prices[i]}
      roleAt={i => (i === frame.day && frame.phase !== 'done' ? 'today' : i <= frame.day ? frame.actions[i] ?? '' : '')} />
    <MatrixGrid label="States by day: row 0 = cash, row 1 = holding" matrix={[frame.cashRow, frame.holdRow]}
      activeCell={{ row: 0, col: frame.day }} highlightedCells={[{ row: 1, col: frame.day }]} />
    {frame.compare && <p role="note" style={{ fontFamily: 'monospace' }}>{compareText(frame.compare)}</p>}
    <p>Day <output>{frame.day}</output>: cash <output>{frame.cashRow[frame.day]}</output> · hold <output>{frame.holdRow[frame.day]}</output>
      {frame.phase === 'done' && <> · answer <output>{frame.result}</output></>}</p>
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
      {beat.frame && <BeatPicture beat={beat} run={run} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} run={run} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
