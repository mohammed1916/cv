// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const PHASES = ['start', 'match', 'done']

// Independently written narration for each phase of the trace.
const PHASE_TEXT = {
  start: 'Every letter of s gets a flag that says whether it should be bold. Before any word is checked, all flags are off.',
  match: 'Each word is tried at every start position of s. Where the slice of s equals the word, every letter of that slice has its flag turned on. Flags that are already on stay on, so overlapping matches simply share letters.',
  done: 'With all flags settled, the letters are read from left to right. A tag opens where a bold run begins and closes where it ends, so touching or overlapping matches end up inside one pair of tags.',
}

// Picks the frames a scene should show: by phase name, by a trailing code line number, or all frames.
function framesFor(run, scene) {
  const frames = run?.frames ?? []
  const id = String(scene?.id ?? '')
  const phase = PHASES.find(name => id === name || id.endsWith(`-${name}`))
  if (phase) return frames.filter(frame => frame.phase === phase)
  const lineMatch = id.match(/line-?(\d+)$/)
  if (lineMatch) return frames.filter(frame => frame.activeLine === Number(lineMatch[1]))
  return frames
}

function phaseOf(scene) {
  const id = String(scene?.id ?? '')
  return PHASES.find(name => id === name || id.endsWith(`-${name}`)) ?? null
}

// Returns one beat per real trace frame for the scene, with narration tied to that frame's values.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = framesFor(run, scene)
  const title = scene?.title ?? 'Bold words'
  return frames.map(frame => {
    const lead = PHASE_TEXT[frame.phase] ?? ''
    const count = frame.bold.filter(Boolean).length
    const tally = `${count} of ${frame.bold.length} letters are bold so far.`
    return { title, narration: `${lead} ${frame.message} ${tally}`.trim(), frame }
  })
}

// The letters of s as tiles. Bold letters are filled; the current match is outlined.
function LetterStrip({ run, frame }) {
  const s = run.s ?? run.input?.s ?? ''
  const from = frame.at
  const to = frame.word && from != null ? from + frame.word.length : -1
  return <div role="img" aria-label="Letters of s with bold flags" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {[...s].map((ch, i) => {
      const bold = frame.bold[i]
      const current = from != null && i >= from && i < to
      return <div key={i} style={{ textAlign: 'center', minWidth: 26 }}>
        <div style={{
          border: current ? '2px solid var(--primary)' : '1px solid var(--border)',
          borderRadius: 4, padding: '2px 4px', fontFamily: 'monospace',
          fontWeight: bold ? 700 : 400,
          background: bold ? 'var(--surface2, #e9d5ff)' : 'transparent',
        }}>{ch}</div>
        <small style={{ fontSize: '0.7em' }}>{i}</small>
      </div>
    })}
  </div>
}

// The comparison the code made at this frame, using the same values.
function CompareLine({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} = "{compare.left.value}" {compare.op} {compare.right.label} = "{compare.right.value}": <output>{compare.verdict}</output>
  </p>
}

function FrameView({ run, frame }) {
  return <>
    <LetterStrip run={run} frame={frame} />
    <CompareLine compare={frame.compare} />
    {frame.result != null && <p>Output: <output style={{ fontFamily: 'monospace' }}>{frame.result}</output></p>}
    <p>{frame.why}</p>
    <p><small>{frame.message}</small></p>
  </>
}

export default function BoldWordsLearningScene({ scene, beat, run }) {
  if (!run) return null
  if (beat?.frame) return <FrameView run={run} frame={beat.frame} />
  const frames = framesFor(run, scene)
  const frame = frames.at(-1) ?? run.frames.at(-1)
  const phase = phaseOf(scene)
  return <>
    {phase && <p>{PHASE_TEXT[phase]}</p>}
    {frames.length === 0 && <p><em>This step does not run for the current input.</em></p>}
    {frame && <FrameView run={run} frame={frame} />}
  </>
}
