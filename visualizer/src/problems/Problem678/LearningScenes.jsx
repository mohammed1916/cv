// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses:
// the characters of the input and the range [lo, hi] of possible open-bracket counts after each one.

const CELL = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 28, height: 30, padding: '0 4px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' }
const TONE = {
  read: { opacity: 0.6 },
  reading: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, borderColor: 'var(--primary)' },
  ahead: { borderStyle: 'dashed' },
  fail: { background: 'var(--danger, #dc2626)', color: '#fff', fontWeight: 700 },
}

// Scene ids may follow the trace phases or the story phases; inspect and update both show the per-character step.
const SCENE_PHASES = { start: ['start'], step: ['step'], inspect: ['step'], update: ['step'], fail: ['fail'], done: ['done', 'fail'] }

const SCENE_TEXT = {
  start: 'Before reading anything, the only possible number of unmatched open brackets is zero, so the range starts as 0 to 0.',
  fail: 'The scan stopped early: even if every star had been an open bracket, there were more closes than opens.',
}

// The input characters. Already read characters are dimmed, the current one is filled, the rest are dashed.
function CharStrip({ text, index, failed }) {
  return <div aria-label="Characters of the input" style={{ display: 'flex', flexWrap: 'wrap', gap: 3, margin: '8px 0' }}>
    {[...text].map((ch, i) => {
      const role = i === index ? (failed ? 'fail' : 'reading') : index !== null && i < index ? 'read' : 'ahead'
      return <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ ...CELL, ...TONE[role] }}>{ch}</span>
        <small>{i}</small>
      </span>
    })}
  </div>
}

// A number line from 0 to the input length. Counts inside [lo, hi] are filled; zero is outlined because the final test asks about it.
function RangeLine({ frame, length }) {
  const max = Math.max(length, 1, frame.hi)
  const cells = []
  for (let v = 0; v <= max; v++) {
    const inside = v >= frame.lo && v <= frame.hi
    cells.push(<span key={v} title={`${v} open`} style={{ ...CELL, minWidth: 22, height: 22, fontSize: 12, ...(inside ? TONE.reading : { opacity: 0.4 }), ...(v === 0 ? { outline: '2px solid var(--text)' } : {}) }}>{v}</span>)
  }
  return <div aria-label="Possible open-bracket counts" style={{ margin: '6px 0' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>{cells}</div>
    <output>{frame.hi < 0 ? `highest count ${frame.hi}: no valid count is left` : `lo ${frame.lo} · hi ${frame.hi}`}</output>
  </div>
}

function charEffect(ch) {
  if (ch === '(') return 'An open bracket adds one to every possible count, so lo and hi both rise by one.'
  if (ch === ')') return 'A close bracket removes one from every possible count, so lo and hi both fall by one.'
  return 'A star could be an open, a close or nothing, so the range widens: hi rises by one and lo falls by one.'
}

function narrate(frame, run) {
  if (frame.phase === 'start') return SCENE_TEXT.start
  if (frame.phase === 'step') {
    const prev = run.frames[run.frames.indexOf(frame) - 1]
    const clamp = prev && prev.lo === 0 && frame.char !== '(' ? ' A count cannot go below zero, so lo stays at 0 (a star that would over-close is read as nothing instead).' : ''
    return `Character ${frame.index} is "${frame.char}". ${charEffect(frame.char)}${clamp} Possible open counts are now ${frame.lo} to ${frame.hi}.`
  }
  if (frame.phase === 'fail') return `Character ${frame.index} is "${frame.char}". Even the highest possible count drops to ${frame.hi}, meaning a close bracket has nothing left to match whatever the stars are. The answer is false.`
  return frame.lo === 0
    ? `All ${run.input.length} characters are read. Zero lies inside the range ${frame.lo} to ${frame.hi}, so some choice of stars closes every bracket. The answer is true.`
    : `All ${run.input.length} characters are read. The fewest possible open brackets is ${frame.lo}, so at least that many stay unclosed. The answer is false.`
}

function framesFor(scene, run) {
  const phases = SCENE_PHASES[scene?.id]
  if (!phases || !run) return []
  if (scene.id === 'done') return [run.frames[run.frames.length - 1]].filter(f => phases.includes(f.phase))
  return run.frames.filter(f => phases.includes(f.phase))
}

function FrameView({ frame, run }) {
  return <div style={{ display: 'grid', gap: 4 }}>
    <CharStrip text={run.input} index={frame.phase === 'done' ? null : frame.index} failed={frame.phase === 'fail'} />
    <RangeLine frame={frame} length={run.input.length} />
    <p>{narrate(frame, run)}</p>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return <p>Run the input to see this scene.</p>
  const frames = framesFor(scene, run)
  if (!frames.length) return <p>{scene?.id === 'fail' ? 'This input never runs out of open brackets, so the scan does not stop early.' : (SCENE_TEXT[scene?.id] ?? 'This step does not run for the current input.')}</p>
  const frame = beat?.frame && frames.includes(beat.frame) ? beat.frame : frames[frames.length - 1]
  return <>
    <FrameView frame={frame} run={run} />
    {frame.phase === 'done' || frame.phase === 'fail' ? <p>Answer: <output>{String(run.result)}</output></p> : null}
  </>
}

// One beat per trace frame belonging to the scene; each beat keeps its own frame so the picture matches the narration.
export function getLearningSteps({ scene, run }) {
  return framesFor(scene, run).map(frame => ({ title: scene.title ?? scene.id, narration: narrate(frame, run), frame }))
}
