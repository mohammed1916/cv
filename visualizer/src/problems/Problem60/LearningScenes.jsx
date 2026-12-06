// Scenes for the guided story. Each scene is one line group of the code, and every picture reads the trace frame for that line.
// The answer slots, the pool of unused digits and the factorial blocks all come from the same frame the narration describes.

// The scene ids a story stage can list. The title is shown in the scene navigation.
export const SCENES = [
  { id: 'perm-start', title: 'Build the factorial table' },
  { id: 'perm-rank', title: 'Make the rank zero-based' },
  { id: 'perm-pool', title: 'Start with a full pool' },
  { id: 'perm-block', title: 'Size each block' },
  { id: 'perm-index', title: 'Pick the block that holds the target' },
  { id: 'perm-append', title: 'Append the digit' },
  { id: 'perm-remove', title: 'Remove it from the pool' },
  { id: 'perm-remainder', title: 'Keep the rank inside the block' },
  { id: 'perm-done', title: 'Read the answer' },
]

// Frame test for each scene. Each test matches the trace frames emitted for one code line.
const MATCHES = {
  'perm-start': frame => frame.phase === 'init' && frame.activeLine === 2,
  'perm-rank': frame => frame.phase === 'adjust',
  'perm-pool': frame => frame.phase === 'init' && frame.activeLine >= 4,
  'perm-block': frame => frame.phase === 'calc' && frame.activeLine === 7,
  'perm-index': frame => frame.phase === 'calc' && frame.activeLine === 8,
  'perm-append': frame => frame.phase === 'select',
  'perm-remove': frame => frame.phase === 'remove',
  'perm-remainder': frame => frame.phase === 'update',
  'perm-done': frame => frame.phase === 'done',
}

// One beat per matching frame. The narration is the frame's own explanation, which names the real digits and ranks.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const matches = MATCHES[scene.id]
  if (!matches) return []
  return run.frames
    .filter(matches)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

const SLOT_STYLE = {
  base: { minWidth: 52, padding: '6px 8px', borderRadius: 6, border: '1px dashed var(--border)', textAlign: 'center', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'monospace' },
  filled: { border: '1px solid #22c55e', background: '#f0fdf4', color: '#15803d', fontWeight: 700 },
  active: { border: '2px solid #6366f1' },
}

// Answer slots: filled ones show the chosen digit, the slot being filled shows a question mark.
function AnswerSlots({ n, frame, activeSlot }) {
  return <div aria-label="Answer slots" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {Array.from({ length: n }, (_, slot) => {
      const value = slot < frame.result.length ? frame.result[slot] : null
      const active = slot === activeSlot && value === null
      return <span key={slot} style={{ ...SLOT_STYLE.base, ...(value !== null ? SLOT_STYLE.filled : {}), ...(active ? SLOT_STYLE.active : {}) }}>
        <small style={{ fontSize: '0.7em' }}>Slot {slot + 1}</small>
        <strong>{value ?? (active ? '?' : '-')}</strong>
      </span>
    })}
  </div>
}

// Pool of unused digits. The chosen index is highlighted, and each digit shows its index in the array.
function Pool({ pool, chosenIndex }) {
  if (!pool.length) return <p><em>the pool is empty, so every digit has a place</em></p>
  return <div aria-label="Pool of unused digits" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {pool.map((digit, index) => {
      const chosen = index === chosenIndex
      return <span key={digit} style={{ padding: '4px 8px', borderRadius: 4, fontWeight: 700, fontFamily: 'monospace', background: chosen ? '#6366f1' : 'var(--surface3, #f3f4f6)', color: chosen ? '#fff' : 'var(--text)' }}>
        <small style={{ fontWeight: 400, fontSize: '0.7em' }}>[{index}]</small> {digit}
      </span>
    })}
  </div>
}

// Factorial table. The exponent used for this position is highlighted.
function FactorialTable({ frame }) {
  return <div aria-label="Factorial table" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.factorial.map((value, exponent) => <span key={exponent} style={{ padding: '3px 6px', borderRadius: 4, fontFamily: 'monospace', fontSize: 12, background: exponent === frame.exponent ? '#fde68a' : 'var(--surface3, #f3f4f6)', fontWeight: exponent === frame.exponent ? 700 : 400, color: '#0f172a' }}>
      {exponent}! = {value}
    </span>)}
  </div>
}

// Blocks: each pool digit owns a run of `block` ranks. The target block is outlined and the earlier ones are dimmed.
function Blocks({ pool, block, index, rank }) {
  return <div aria-label="Factorial blocks" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {pool.map((digit, j) => {
      const state = j === index ? 'target' : index >= 0 && j < index ? 'skipped' : index >= 0 ? 'beyond' : 'plain'
      const start = j * block
      const end = (j + 1) * block - 1
      return <div key={digit} style={{
        display: 'flex', flexDirection: 'column', gap: 2, padding: '6px 8px', minWidth: 120, borderRadius: 6, fontSize: 12,
        border: state === 'target' ? '2px solid #6366f1' : '1px solid var(--border)',
        background: state === 'target' ? '#eef2ff' : 'var(--surface)', color: '#0f172a', opacity: state === 'skipped' ? 0.6 : 1,
      }}>
        <strong>Starts with {digit}</strong>
        <span>ranks {start} to {end}</span>
        <em>{state === 'target' ? `Target block, rank ${rank} is inside` : state === 'skipped' ? `Skipped, ${block} permutations` : state === 'beyond' ? 'After the target' : `${block} permutations`}</em>
      </div>
    })}
  </div>
}

// The shared picture for every scene. Each scene passes the focus it needs, and the others are shown more quietly.
function PermutationStage({ run, frame, focus }) {
  const n = run.input.n
  const choosing = frame.phase === 'calc' || frame.phase === 'select'
  const showBlocks = (frame.phase === 'calc' || frame.phase === 'select') && frame.block
  const activeSlot = choosing ? frame.position : -1
  const chosenIndex = frame.index >= 0 && (frame.phase === 'select' || frame.phase === 'calc') ? frame.index : -1
  const dim = section => (focus === section ? 1 : 0.55)

  return <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <section style={{ opacity: dim('slots') }}>
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Answer ({frame.result.length} of {n} chosen)</h4>
      <AnswerSlots n={n} frame={frame} activeSlot={activeSlot} />
    </section>

    <section style={{ opacity: dim('pool') }}>
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Pool ({frame.pool.length} left)</h4>
      <Pool pool={frame.pool} chosenIndex={chosenIndex} />
    </section>

    {showBlocks && <section style={{ opacity: dim('blocks') }}>
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Blocks of {frame.block} permutations, rank {frame.rank}</h4>
      <Blocks pool={frame.pool} block={frame.block} index={frame.index} rank={frame.rank} />
    </section>}

    <section style={{ opacity: dim('factorial') }}>
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Factorials</h4>
      <FactorialTable frame={frame} />
    </section>

    {frame.phase !== 'init' && frame.phase !== 'adjust' && frame.phase !== 'done' && frame.block === null && <p style={{ margin: 0, fontSize: 12 }}>Rank now {frame.rank}.</p>}
  </div>
}

// Block sizing: the factorial for the remaining positions is the block size for every pool digit.
function BlockSizing({ run, frame }) {
  return <>
    <PermutationStage run={run} frame={frame} focus="factorial" />
    <p>Block size = {frame.exponent}! = {frame.block}. Every digit in the pool gets a block of this many ranks.</p>
  </>
}

// Index choice: the rank divided by the block size gives the number of whole blocks to skip.
function IndexChoice({ run, frame }) {
  return <>
    <PermutationStage run={run} frame={frame} focus="blocks" />
    {frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}: {frame.compare.verdict}</p>}
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!frame || !run) return null
  const id = scene.id

  // Scenes that show the setup or the answer before any block is chosen.
  const focus = id === 'perm-start' ? 'factorial' : id === 'perm-pool' ? 'pool' : id === 'perm-append' ? 'slots' : id === 'perm-remove' ? 'pool' : id === 'perm-remainder' ? 'blocks' : id === 'perm-done' ? 'slots' : 'pool'

  return <div className="guided-learning__scene-body" aria-label={scene.title} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    {id === 'perm-block'
      ? <BlockSizing run={run} frame={frame} />
      : id === 'perm-index'
        ? <IndexChoice run={run} frame={frame} />
        : <PermutationStage run={run} frame={frame} focus={focus} />}

    {id === 'perm-rank' && frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label}: {frame.compare.verdict}</p>}
    {id === 'perm-remainder' && frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}: {frame.compare.verdict}</p>}
    {id === 'perm-done' && <div role="status" style={{ padding: '8px 10px', borderRadius: 6, background: '#f0fdf4', color: '#15803d', fontWeight: 700 }}>Answer: "{run.result}"</div>}

    <p>{frame.why}</p>
  </div>
}

export { SCENES as learningScenes }
