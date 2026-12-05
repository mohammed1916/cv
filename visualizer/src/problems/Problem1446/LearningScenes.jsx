// Scenes for the guided story. Pictures come from the fixed edge inputs, the run input, or the same trace frames the walkthrough uses.
import { EDGE_CASES, PHASE_SCENES, runsOf } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

export { getLearningSteps } from './learningSteps.js'

// Authored sample used when a scene opens without a run.
const SAMPLE = 'aabbbc'

const inputOf = run => run?.input ?? SAMPLE

// Per-index counters from the trace: the run length and best value after each letter.
function countsOf(run) {
  const trace = run?.frames ? run : buildTrace(parseInput(SAMPLE))
  const byIndex = []
  for (const frame of trace.frames) {
    if (frame.phase === 'start' || frame.phase === 'record') byIndex[frame.snapshot.index] = frame.snapshot
  }
  return byIndex
}

const cellStyle = (on, extra = {}) => ({
  minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: on ? 700 : 400,
  background: on ? 'var(--primary)' : 'var(--surface)', color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
  ...extra,
})

// The letters as cells. tone marks highlighted positions; under adds a small caption below each cell.
function Cells({ text, tone = () => false, under = () => null }) {
  return <div aria-label="Letters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((letter, i) => <div key={i} style={{ textAlign: 'center' }}>
      <span style={cellStyle(tone(i))}>{letter}</span>
      {under(i) !== null && <small style={{ display: 'block', color: 'var(--text)' }}>{under(i)}</small>}
    </div>)}
  </div>
}

// Each run drawn as a block of its letters. The longest run is highlighted and labelled.
function RunBlocks({ text }) {
  const runs = runsOf(text)
  const best = Math.max(...runs.map(run => run.length))
  return <div aria-label="Runs as blocks" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {runs.map(run => <figure key={run.start} style={{ margin: 0, textAlign: 'center' }}>
      <div style={{ display: 'flex', gap: 2 }}>
        {[...run.letter.repeat(run.length)].map((letter, k) => <span key={k} style={cellStyle(run.length === best)}>{letter}</span>)}
      </div>
      <figcaption style={{ color: 'var(--text)' }}>length {run.length}{run.length === best ? ' (longest)' : ''}</figcaption>
    </figure>)}
  </div>
}

// The run lengths as a list, with the largest one marked as the answer.
function RunList({ text }) {
  const lengths = runsOf(text).map(run => run.length)
  const best = Math.max(...lengths)
  return <p style={{ color: 'var(--text)' }}>
    List of run lengths: [{lengths.map((length, i) => <span key={i} style={{ fontWeight: length === best ? 700 : 400 }}>{i > 0 ? ', ' : ''}{length}</span>)}]
    {' '}· largest: {best}
  </p>
}

function EdgeScene({ edgeKey, beat }) {
  const edge = EDGE_CASES[edgeKey]
  const long = edge.input.length > 24
  return <>
    <p>{beat?.narration}</p>
    {!long && <Cells text={edge.input} tone={() => true} under={i => i} />}
    <RunBlocks text={edge.input} />
    {beat?.answer !== undefined && <p style={{ color: 'var(--text)' }}>Answer for '{long ? `${edge.input.length} letters` : edge.input}': <output>{beat.answer}</output></p>}
  </>
}

// The frame's own snapshot: the current run from runStart to index, and the best run.
function PhaseScene({ beat }) {
  const step = beat?.step;
  if (!step) return <p>{beat?.narration}</p>;
  const { s, index, run: runLength, best, runStart, bestStart, bestEnd, same } = step.snapshot;
  const inBest = i => best > 0 && i >= bestStart && i <= bestEnd;
  return <>
    <p>{beat.narration}</p>
    <Cells text={s} tone={i => i >= runStart && i <= index}
      under={i => (i === index ? (same === null ? 'now' : same ? 'now, match' : 'now, differs') : inBest(i) ? 'best' : null)} />
    <p style={{ color: 'var(--text)' }}>Current run: {runLength} · Best run: {best}</p>
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id.startsWith('edge-')) return <EdgeScene edgeKey={id.slice('edge-'.length)} beat={beat} />;
  if (id in PHASE_SCENES) return <PhaseScene beat={beat} run={run} />;
  if (id === 'what-is-run') return <>
    <p>{beat?.narration}</p>
    <RunBlocks text={inputOf(run)} />
  </>;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    <Cells text={inputOf(run)} tone={() => true} under={i => i} />
  </>;
  if (id === 'intuition-neighbour') {
    const s = inputOf(run)
    return <>
      <p>{beat?.narration}</p>
      <Cells text={s} tone={i => i > 0 && s[i] === s[i - 1]}
        under={i => (i === 0 ? 'first' : s[i] === s[i - 1] ? 'matches left' : 'differs')} />
    </>
  }
  if (id === 'intuition-restart') {
    const counts = countsOf(run)
    return <>
      <p>{beat?.narration}</p>
      <Cells text={inputOf(run)} tone={i => counts[i]?.run === 1 && i > 0}
        under={i => `run ${counts[i]?.run ?? ''}`} />
      <p style={{ color: 'var(--text)' }}>Highlighted cells are where a run restarts at 1.</p>
    </>
  }
  if (id === 'intuition-keep-best') {
    const counts = countsOf(run)
    return <>
      <p>{beat?.narration}</p>
      <Cells text={inputOf(run)} tone={i => counts[i]?.best !== counts[i - 1]?.best}
        under={i => `best ${counts[i]?.best ?? ''}`} />
      <RunBlocks text={inputOf(run)} />
    </>
  }
  if (id === 'brute-force') {
    const s = inputOf(run)
    const starts = [...s.slice(0, 8)].map((_, i) => i)
    return <>
      <p>{beat?.narration}</p>
      {starts.map(start => {
        let length = 1
        while (start + length < s.length && s[start + length] === s[start]) length += 1
        return <div key={start} style={{ margin: '6px 0' }}>
          <Cells text={s} tone={i => i >= start && i < start + length} />
          <small style={{ color: 'var(--text)' }}>Start {start}: scans {length} letter{length === 1 ? '' : 's'}</small>
        </div>
      })}
      {s.length > 8 && <small style={{ color: 'var(--text)' }}>First 8 starts shown.</small>}
    </>
  }
  if (id === 'run-list') return <>
    <p>{beat?.narration}</p>
    <RunBlocks text={inputOf(run)} />
    <RunList text={inputOf(run)} />
  </>;
  if (id === 'one-pass') {
    const counts = countsOf(run)
    return <>
      <p>{beat?.narration}</p>
      <Cells text={inputOf(run)} tone={() => false}
        under={i => <>run {counts[i]?.run ?? ''}<br />best {counts[i]?.best ?? ''}</>} />
      <p style={{ color: 'var(--text)' }}>Two numbers are kept as the scan moves left to right.</p>
    </>
  }
  if (id === 'chosen-one-pass') {
    const s = inputOf(run)
    const runCount = runsOf(s).length
    return <>
      <p>{beat?.narration}</p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '8px 0' }}>
        <div style={{ ...cellStyle(false), padding: 10, minWidth: 180 }}>
          <strong>Run list</strong>
          <p style={{ color: 'var(--text)', margin: '4px 0' }}>Stores {runCount} lengths for this input.</p>
        </div>
        <div style={{ ...cellStyle(true), padding: 10, minWidth: 180 }}>
          <strong>One pass</strong>
          <p style={{ margin: '4px 0' }}>Stores 2 numbers, whatever the input length.</p>
        </div>
      </div>
    </>
  }
  return <p>{beat?.narration}</p>;
}
