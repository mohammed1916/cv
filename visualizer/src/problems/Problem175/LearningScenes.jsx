// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The frames come from algorithm.js buildTrace: each one carries personIndex, matches (addressIds
// joined to the current person), emitted (result rows so far) and phase.

const SCENE_PHASE = {
  'load-tables': 'init',
  'next-person': 'person',
  'matched-address': 'match',
  'no-address': 'unmatched',
  'result': 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is two tables, Person and Address. The output has one row per person with first name, last name, city and state. A person with no address still appears, with NULL city and state.',
  'expected-answer': 'Each person contributes one row for every address that shares their personId. A person with no matching address contributes one row with NULL for city and state. Nobody is dropped.',
  'load-tables': 'Start with an empty result. The Person rows are read in order, and the Address rows are kept for matching.',
  'next-person': 'For the current person, find every Address row whose personId equals this person\'s personId. How many matches there are decides the next branch.',
  'matched-address': 'Each matching address joins to the person. It adds one row that pairs the person\'s name with that address\'s city and state.',
  'no-address': 'The person has no matching address, so the LEFT JOIN keeps them with NULL city and state. This is the case an INNER JOIN would lose.',
  'result': 'Every person has been read and every match emitted. The result has one row for each person-address pair, plus one NULL row for each person with no address.',
  'chosen-strategy': 'A LEFT JOIN on personId gives exactly the required output. The loop above is the same join written out, one person at a time.',
}

const CELL = {
  base: { fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', textAlign: 'left' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  matched: { background: 'var(--surface)', color: 'var(--text)', outline: '2px solid var(--primary)' },
  faded: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  fresh: { background: 'var(--surface)', color: 'var(--text)', outline: '2px solid #16a34a' },
  nullCell: { background: 'var(--surface)', color: 'var(--text)', fontStyle: 'italic', opacity: 0.8 },
}

const shown = value => (value === null || value === undefined ? 'NULL' : String(value))

// The two input tables, with the current person and its matched addresses highlighted.
function Tables({ run, frame }) {
  const matched = new Set(frame.matches ?? [])
  const personRow = frame.personIndex == null ? null : run.input.person[frame.personIndex]?.personId
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, margin: '8px 0' }}>
    <section aria-label="Person table">
      <h4 style={{ margin: '0 0 4px' }}>Person</h4>
      <table style={{ borderCollapse: 'collapse', fontSize: 12 }}>
        <thead><tr><th>personId</th><th>firstName</th><th>lastName</th></tr></thead>
        <tbody>{run.input.person.map((row, index) => {
          const current = index === frame.personIndex
          return <tr key={row.personId} style={current ? CELL.current : undefined}>
            <td style={CELL.base}>{row.personId}</td><td style={CELL.base}>{row.firstName}</td><td style={CELL.base}>{row.lastName}</td>
          </tr>
        })}</tbody>
      </table>
    </section>
    <section aria-label="Address table">
      <h4 style={{ margin: '0 0 4px' }}>Address</h4>
      <table style={{ borderCollapse: 'collapse', fontSize: 12 }}>
        <thead><tr><th>addressId</th><th>personId</th><th>city</th><th>state</th></tr></thead>
        <tbody>{run.input.address.length === 0
          ? <tr><td colSpan={4}>no rows</td></tr>
          : run.input.address.map(row => {
            const isMatch = row.personId === personRow && matched.has(row.addressId)
            const faded = frame.personIndex != null && !isMatch
            return <tr key={row.addressId} style={isMatch ? CELL.matched : faded ? CELL.faded : undefined}>
              <td style={CELL.base}>{row.addressId}</td><td style={CELL.base}>{row.personId}</td><td style={CELL.base}>{row.city}</td><td style={CELL.base}>{row.state}</td>
            </tr>
          })}</tbody>
      </table>
    </section>
  </div>
}

// The result rows so far. The last row added in this frame is marked as new.
function Result({ frame, total }) {
  const rows = frame.emitted ?? []
  return <section aria-label="Joined result so far">
    <h4 style={{ margin: '8px 0 4px' }}>Result so far ({rows.length} of {total} rows)</h4>
    {rows.length === 0 ? <p><em>no rows yet</em></p>
      : <table style={{ borderCollapse: 'collapse', fontSize: 12 }}>
        <thead><tr><th>firstName</th><th>lastName</th><th>city</th><th>state</th></tr></thead>
        <tbody>{rows.map((row, index) => {
          const fresh = index === rows.length - 1 && (frame.phase === 'match' || frame.phase === 'unmatched')
          return <tr key={index} style={fresh ? CELL.fresh : undefined}>
            {row.map((value, column) => <td key={column} style={{ ...CELL.base, ...(value === null ? CELL.nullCell : null) }}>{shown(value)}</td>)}
          </tr>
        })}</tbody>
      </table>}
  </section>
}

// Compact comparison from the trace, shown only in the person and match frames.
function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    <code>{compare.left.label} {compare.op} {compare.right.label}</code>: {shown(compare.left.value)} {compare.op} {shown(compare.right.value)}. {compare.verdict}
  </p>
}

// Shows one frame of the trace as a picture of the tables and the result so far.
function FrameScene({ run, frame }) {
  return <>
    <p role="status"><strong>{frame.message}</strong></p>
    <Tables run={run} frame={frame} />
    <Compare compare={frame.compare} />
    <Result frame={frame} total={run.result.length} />
  </>
}

// Used for the input and answer scenes. Shows the finished result with the input tables beside it.
function Outcome({ run }) {
  const last = run.frames.at(-1)
  return <>
    <Tables run={run} frame={{ personIndex: null, matches: [] }} />
    <Result frame={last} total={run.result.length} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  const phase = SCENE_PHASE[id]
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : []
  if (!frames.length) return <>
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    <p><em>This step does not run for the current input.</em></p>
  </>

  return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <FrameScene run={run} frame={frame} />
    </li>)}</ol>
  </>
}

// Narration for every scene. Each step names the trace frame it draws.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const phase = SCENE_PHASE[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${text} ${frame.why}`, frame }))
  }
  return text ? [{ title: scene.title, narration: text }] : []
}
