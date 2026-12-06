// Guided-story scenes for Problem 454. Every picture is drawn from one frame of the same run that the
// walkthrough narrates: the four arrays with the indices in use, the pair-sum table in that frame, and the total.

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-record': frame => frame.phase === 'building_map',
  'impl-table-done': frame => frame.phase === 'map_complete',
  'impl-lookup': frame => frame.phase === 'checking',
  'impl-found': frame => frame.phase === 'found',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty table, because no pair sums have been recorded yet.',
  'impl-record': 'Take one pair from nums1 and nums2 and add one to the count of its sum. Repeated sums are kept, not overwritten.',
  'impl-table-done': 'Every pair from the first two arrays is now recorded, so the table is complete.',
  'impl-lookup': 'Take one pair from nums3 and nums4 and look up the negation of its sum in the table.',
  'impl-found': 'Each stored pair with that negated sum forms a zero-sum tuple with this pair, so the total grows by the count.',
  'impl-done': 'Every pair from the last two arrays has been checked, so the total counts all zero-sum index tuples.',
}

const SCENE_TEXT = {
  'input-output': 'The input is four equal-length arrays. The output is how many index tuples (i, j, k, l) make the four values sum to zero.',
  'req-repeats': 'Equal values at different indices are different tuples. The table keeps how many pairs share each sum, so no tuple is lost.',
  'chosen-strategy': 'Split the four arrays into two halves. Pair sums from the first half go in a table, and each pair sum from the second half asks the table how many matches it has.',
}

// Returns one beat per frame the scene needs. An empty list makes the walkthrough use the scene description.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const NAMES = ['nums1', 'nums2', 'nums3', 'nums4']

const styles = {
  row: { display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' },
  name: { minWidth: 56, fontWeight: 700, fontSize: '0.8em', textTransform: 'uppercase', color: 'var(--text-muted)' },
  cell: { minWidth: 32, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  entry: { display: 'flex', justifyContent: 'space-between', gap: 12, minWidth: 140, padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'monospace' },
  entryFocus: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  total: { fontSize: '1.8em', fontWeight: 700, fontFamily: 'monospace' },
}

// One array as a row of cells. Indices listed in active are highlighted.
function ArrayRow({ label, values, active = [] }) {
  return <div aria-label={label} style={styles.row}>
    <span style={styles.name}>{label}</span>
    {values.map((value, i) => <span key={i} style={{ ...styles.cell, ...(active.includes(i) ? styles.active : null) }}>{value}</span>)}
  </div>
}

// The four arrays. Highlights the indices in use for this frame: (ia, ib) for a table entry, (ic, id) for a lookup.
function Arrays({ run, frame }) {
  const active = [
    frame && [frame.ia].filter(x => x !== null && x !== undefined),
    frame && [frame.ib].filter(x => x !== null && x !== undefined),
    frame && [frame.ic].filter(x => x !== null && x !== undefined),
    frame && [frame.id].filter(x => x !== null && x !== undefined),
  ]
  return run.input.map((values, k) => <ArrayRow key={NAMES[k]} label={NAMES[k]} values={values} active={active[k] ?? []} />)
}

// The pair-sum table in this frame, sorted by sum. The sum being recorded or looked up is highlighted.
function Table({ pairs, focus }) {
  const rows = [...pairs].sort((x, y) => x[0] - y[0])
  if (!rows.length) return <p><em>The table is empty.</em></p>
  return <div aria-label="Pair sum table" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '6px 0' }}>
    {rows.map(([sum, count]) => <div key={sum} style={{ ...styles.entry, ...(sum === focus ? styles.entryFocus : null) }}>
      <span>sum {sum}</span><span>{count} pair{count === 1 ? '' : 's'}</span>
    </div>)}
  </div>
}

function Total({ value }) {
  return <p>Count so far: <output style={styles.total}>{value}</output></p>
}

function Outcome({ run }) {
  return <>
    <Arrays run={run} frame={null} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// Every recording and lookup scene uses the same layout: arrays, table, total, and the frame's own message.
function StepScene({ frame, run, focus }) {
  return <>
    <Arrays run={run} frame={frame} />
    <Table pairs={frame.pairs} focus={focus} />
    {frame.need !== null && frame.need !== undefined && <p>Looking up <output>{frame.need}</output>: {frame.matched ?? 0} match(es).</p>}
    <Total value={frame.total} />
    <p>{frame.message}</p>
  </>
}

// Scene component. It reads only the beat frame it is given, so the drawing always matches that frame.
export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const frame = beat?.frame

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-repeats') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Arrays run={run} frame={null} />
  </>

  if (!frame) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  if (id === 'impl-start') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <Arrays run={run} frame={null} />
    <Table pairs={frame.pairs} focus={null} />
    <Total value={frame.total} />
  </>

  if (id === 'impl-record') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <StepScene frame={frame} run={run} focus={frame.sum} />
  </>

  if (id === 'impl-table-done') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <Table pairs={frame.pairs} focus={null} />
    <Total value={frame.total} />
  </>

  if (id === 'impl-lookup') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <StepScene frame={frame} run={run} focus={frame.need} />
  </>

  if (id === 'impl-found') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <StepScene frame={frame} run={run} focus={frame.need} />
  </>

  if (id === 'impl-done') return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
