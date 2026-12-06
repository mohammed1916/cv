// Guided scenes for the width-of-tree problem. Every picture is drawn from the trace frames of the run
// the walkthrough uses. Each level frame carries the heap-style position of every present node, so the
// strip below shows the gaps that a plain node count would miss.

const SCENE_TEXT = {
  start: 'Begin at the root and give it position 0. Each child of a node at position p gets position 2p for the left child and 2p + 1 for the right child. The positions keep the shape of a complete tree, so a missing node still leaves its position empty.',
  levels: 'Each level is measured from its first present position to its last. Any empty positions between them count toward the width, because the level keeps its place in the full tree. The best width is the largest of these measurements.',
  finish: 'When the next level has no nodes, the walk ends. The best width seen across all levels is the answer.',
}

// Scene id decides which frames the beats use. Unknown ids show every frame in order.
const SCENE_PHASES = {
  start: ['start'],
  levels: ['level'],
  finish: ['done'],
}

function beatFor(frame) {
  if (frame.phase === 'start') return { title: 'Root position', narration: SCENE_TEXT.start, frame }
  if (frame.phase === 'done') return { title: 'Widest level', narration: `${SCENE_TEXT.finish} ${frame.message}`, frame }
  return {
    title: `Level ${frame.depth}`,
    narration: `${SCENE_TEXT.levels} ${frame.message}`,
    frame,
  }
}

export function getLearningSteps({ scene, run }) {
  if (!run || !run.frames) return []
  const phases = SCENE_PHASES[scene?.id]
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  return frames.map(beatFor)
}

// Cells from the first to the last position of one level. Present nodes show their value, and
// empty positions inside the span appear as gaps so the width is visible.
function LevelStrip({ frame }) {
  if (!frame.level || frame.level.length === 0) return null
  const lo = frame.level[0].pos
  const hi = frame.level[frame.level.length - 1].pos
  const byPos = new Map(frame.level.map(item => [item.pos, item]))
  const cells = []
  for (let p = lo; p <= hi; p++) cells.push({ pos: p, item: byPos.get(p) ?? null })
  return <div aria-label={`Level ${frame.depth} positions`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {cells.map(cell => <div key={cell.pos} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <span style={{ ...CELL.base, ...(cell.item ? CELL.present : CELL.gap) }}>{cell.item ? cell.item.value : ''}</span>
      <small>{cell.pos}</small>
    </div>)}
  </div>
}

const CELL = {
  base: { minWidth: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', boxSizing: 'border-box' },
  present: { background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--primary)' },
  gap: { background: 'transparent', color: 'var(--text)', opacity: 0.4, borderStyle: 'dashed' },
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!run) return <p>Enter a tree to see this step.</p>
  if (beats.length === 0) return <p>This step does not run for the current input.</p>
  return <section aria-label="Width of binary tree scene">
    {beats.map((beat, index) => <article key={index}>
      <h4>{beat.title}</h4>
      {beat.frame.phase === 'level' && <LevelStrip frame={beat.frame} />}
      {beat.frame.phase === 'level' && <output aria-label="Level width">{`Width ${beat.frame.width}, best ${beat.frame.best}`}</output>}
      {beat.frame.phase === 'done' && <output aria-label="Result">{`Maximum width: ${beat.frame.result}`}</output>}
      <p>{beat.narration}</p>
    </article>)}
  </section>
}
