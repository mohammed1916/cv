import { EDGE_CASES, runForScene } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const fmt = v => (v === null || v === undefined ? '-inf' : String(v))
const range = k => Array.from({ length: k }, (_, x) => x)

const CHIP = { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' }
const ON = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const OFF = { background: 'var(--surface)', color: 'var(--text)' }

// Cell roles for the DP grid: the cell being decided, the cells it reads, the prefix it covers, and the empty borders.
const ROLE = {
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  source: { background: 'var(--surface2)', outline: '2px solid var(--primary)', outlineOffset: -2 },
  prefix: { background: 'var(--surface2)' },
  border: { background: 'var(--surface)', fontStyle: 'italic' },
}

const KEY_SOURCE = [['current', 'cell being decided'], ['source', 'cells it reads']]

// The values of one list as chips. Marked positions are 0-based indexes into the list.
function ListChips({ label, values, marked = [] }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>
    <span>{label}:</span>
    {values.map((v, k) => <span key={k} style={{ ...CHIP, ...(marked.includes(k) ? ON : OFF) }}>{v}</span>)}
  </div>
}

function Lists({ run, first = [], second = [] }) {
  return <>
    <ListChips label="First list" values={run.input.nums1} marked={first} />
    <ListChips label="Second list" values={run.input.nums2} marked={second} />
  </>
}

// The DP grid. roleOf(row, col) picks the highlight for each cell of the table in the snapshot.
function DpGrid({ snapshot, roleOf = () => null }) {
  const { nums1, nums2, table } = snapshot
  return <div style={{ overflowX: 'auto' }}>
    <table aria-label="Dynamic programming table" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 13 }}>
      <thead><tr><th /><th>0</th>{nums2.map((v, c) => <th key={c}>{v}</th>)}</tr></thead>
      <tbody>{table.map((row, r) => <tr key={r}>
        <th>{r === 0 ? '0' : nums1[r - 1]}</th>
        {row.map((v, c) => {
          const role = roleOf(r, c)
          const strong = role === 'current'
          return <td key={c} data-cell={`${r},${c}`} style={{
            padding: '4px 8px', textAlign: 'right',
            border: `${strong ? 2 : 1}px solid ${strong ? 'var(--text)' : 'var(--border)'}`,
            ...(ROLE[role] ?? {}),
          }}>{fmt(v)}</td>
        })}
      </tr>)}</tbody>
    </table>
  </div>
}

function Key({ items }) {
  return <p style={{ fontSize: 12 }}>{items.map(([role, text]) => <span key={role} style={{ marginRight: 14 }}>
    <span style={{ ...ROLE[role], border: '1px solid var(--border)', padding: '0 8px' }}>&nbsp;</span> {text}
  </span>)}</p>
}

// Highlights the cell (i, j) and the three cells it reads: the cell above, the cell to the left and the diagonal.
function sourceRole(i, j) {
  return (r, c) => {
    if (r === i && c === j) return 'current'
    if ((r === i - 1 && c === j) || (r === i && c === j - 1) || (r === i - 1 && c === j - 1)) return 'source'
    return null
  }
}

const framesOf = (run, kind) => run.frames.filter(frame => frame.kind === kind)
const storeAt = (run, i, j) => framesOf(run, 'store').find(frame => frame.snapshot.i === i && frame.snapshot.j === j)
// A pair frame with a full diagonal when the input allows one, so the three reads are all real cells.
const pairFrame = run => framesOf(run, 'pair').find(frame => frame.snapshot.i >= 2 && frame.snapshot.j >= 2) ?? framesOf(run, 'pair')[0]

// The three candidates for one cell, read from the snapshot's table.
function Candidates({ snapshot }) {
  const { i, j, table, a, b, pair } = snapshot
  return <ul>
    <li>{`Skip a value from the first list: cell (${i - 1}, ${j}) holds ${fmt(table[i - 1][j])}.`}</li>
    <li>{`Skip a value from the second list: cell (${i}, ${j - 1}) holds ${fmt(table[i][j - 1])}.`}</li>
    <li>{`Pair ${a} with ${b}: candidate ${pair}, using diagonal cell (${i - 1}, ${j - 1}).`}</li>
  </ul>
}

// Pairs split by whether the diagonal total is positive (extends) or not (restarts).
function RestartPairs({ run }) {
  const pairs = framesOf(run, 'pair').map(frame => frame.snapshot)
  const positive = s => s.prev !== null && s.prev > 0
  const extend = pairs.filter(positive).slice(0, 3)
  const restart = pairs.filter(s => !positive(s)).slice(0, 3)
  const line = s => `${s.a} x ${s.b} = ${s.a * s.b}; carried total ${positive(s) ? s.prev : 0}; pair ${s.pair}`
  return <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
    <div>
      <strong>Positive total: extends</strong>
      <ul>{extend.map((s, k) => <li key={k}><code>{line(s)}</code></li>)}{extend.length === 0 && <li>none in this input</li>}</ul>
    </div>
    <div>
      <strong>Zero or negative total: restarts</strong>
      <ul>{restart.map((s, k) => <li key={k}><code>{line(s)}</code></li>)}{restart.length === 0 && <li>none in this input</li>}</ul>
    </div>
  </div>
}

function BarRow({ label, value, percent }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
    <span style={{ width: 170 }}>{label}</span>
    <div style={{ flex: 1 }}>
      <span aria-hidden="true" style={{ display: 'block', height: 12, width: `${percent}%`, minWidth: 2, background: 'var(--primary)', borderRadius: 4 }} />
    </div>
    <output>{value}</output>
  </div>
}

// C(n, k) with exact integer steps, used to count equal-length index pairs.
function binomial(n, k) {
  let r = 1
  for (let t = 1; t <= k; t++) r = Math.round((r * (n - k + t)) / t)
  return r
}

function BruteForceCount({ run }) {
  const m = run.input.nums1.length
  const n = run.input.nums2.length
  const pairs = binomial(m + n, m) - 1
  const cells = m * n
  return <>
    <p>{`For this input, brute force must check ${pairs} pairs of equal-length nonempty subsequences. The table fills only ${cells} cells.`}</p>
    <BarRow label="Brute-force pairs" value={pairs} percent={100} />
    <BarRow label="DP cells filled" value={cells} percent={Math.max(1, Math.round((cells / pairs) * 100))} />
  </>
}

// Every single pair product, with the largest one highlighted, beside the answer that may combine several pairs.
function ProductGrid({ run }) {
  const { nums1, nums2 } = run.input
  let best = { r: 0, c: 0, value: -Infinity }
  nums1.forEach((a, r) => nums2.forEach((b, c) => {
    if (a * b > best.value) best = { r, c, value: a * b }
  }))
  return <>
    <div style={{ overflowX: 'auto' }}>
      <table aria-label="Products of single pairs" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 13 }}>
        <thead><tr><th /> {nums2.map((b, c) => <th key={c}>{b}</th>)}</tr></thead>
        <tbody>{nums1.map((a, r) => <tr key={r}>
          <th>{a}</th>
          {nums2.map((b, c) => {
            const hot = r === best.r && c === best.c
            return <td key={c} style={{ padding: '4px 8px', textAlign: 'right', border: '1px solid var(--border)', ...(hot ? ROLE.current : {}) }}>{a * b}</td>
          })}
        </tr>)}</tbody>
      </table>
    </div>
    <p>{`Best single product: ${best.value}. The answer for this input is ${run.result}, which may combine several pairs.`}</p>
  </>
}

// Requirement scenes show their fixed input, its table and the answer the narration states.
function EdgeScene({ scene, run }) {
  const edge = EDGE_CASES[scene.id]
  const last = run.frames.at(-1).snapshot
  return <>
    <Lists run={run} />
    <DpGrid snapshot={last} roleOf={(r, c) => (r === last.i && c === last.j ? 'current' : null)} />
    <output aria-label="Answer">Answer: {run.result} (expected {edge.answer})</output>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const source = runForScene(scene, run)
  if (!source) return null
  if (EDGE_CASES[scene.id]) return <EdgeScene scene={scene} run={source} />

  if (scene.id === 'input-output') return <><Lists run={source} /><p>The answer is one number.</p></>

  if (scene.id === 'expected-answer') return <>
    <Lists run={source} />
    <output aria-label="Answer">Answer: {source.result}</output>
  </>

  if (scene.id === 'prefix-table') {
    const m = source.input.nums1.length
    const n = source.input.nums2.length
    const snap = storeAt(source, Math.min(2, m), Math.min(2, n))?.snapshot ?? source.frames.at(-1).snapshot
    const { i, j } = snap
    return <>
      <Lists run={source} first={range(i)} second={range(j)} />
      <DpGrid snapshot={snap} roleOf={(r, c) => {
        if (r === i && c === j) return 'current'
        return r <= i && c <= j ? 'prefix' : null
      }} />
      <Key items={[['current', `cell (${i}, ${j})`], ['prefix', 'prefix it covers']]} />
      <p>{`Cell (${i}, ${j}) covers the first ${i} values of the first list and the first ${j} of the second list.`}</p>
    </>
  }

  if (scene.id === 'keep-or-restart') return <>
    <p>{`Each pair below shows its carried total from the diagonal cell. Only a positive total is carried into the pair.`}</p>
    <RestartPairs run={source} />
  </>

  if (scene.id === 'skip-or-pair') {
    const snap = pairFrame(source)?.snapshot ?? source.frames.at(-1).snapshot
    return <>
      <Lists run={source} first={snap.i ? [snap.i - 1] : []} second={snap.j ? [snap.j - 1] : []} />
      <DpGrid snapshot={snap} roleOf={sourceRole(snap.i, snap.j)} />
      <Key items={KEY_SOURCE} />
      {snap.a !== undefined && <Candidates snapshot={snap} />}
    </>
  }

  if (scene.id === 'chosen-dp') {
    const snap = source.frames.at(-1).snapshot
    return <>
      <Lists run={source} />
      <DpGrid snapshot={snap} roleOf={sourceRole(snap.i, snap.j)} />
      <Key items={KEY_SOURCE} />
      <p>{`The final cell (${snap.i}, ${snap.j}) reads the three cells above, to the left and on the diagonal, as the bottom-up table does.`}</p>
    </>
  }

  if (scene.id === 'borders') {
    const frame = beat?.frame ?? source.frames.find(f => f.kind === 'border')
    if (!frame) return null
    return <>
      <DpGrid snapshot={frame.snapshot} roleOf={(r, c) => (r === 0 || c === 0 ? 'border' : null)} />
      <Key items={[['border', 'empty prefix border']]} />
      <p role="status">{frame.message}</p>
    </>
  }

  if (scene.id === 'pair-check') {
    const frame = beat?.frame ?? pairFrame(source)
    if (!frame) return null
    const s = frame.snapshot
    return <>
      <Lists run={source} first={[s.i - 1]} second={[s.j - 1]} />
      <DpGrid snapshot={s} roleOf={sourceRole(s.i, s.j)} />
      <Key items={KEY_SOURCE} />
      <p>{`${s.a} x ${s.b} + max(0, ${fmt(s.prev)}) = ${s.pair}`}</p>
      <p role="status">{frame.message}</p>
    </>
  }

  if (scene.id === 'store-best') {
    const frame = beat?.frame ?? framesOf(source, 'store')[0]
    if (!frame) return null
    const s = frame.snapshot
    return <>
      <DpGrid snapshot={s} roleOf={sourceRole(s.i, s.j)} />
      <Key items={KEY_SOURCE} />
      <Candidates snapshot={s} />
      <p>{`The stored value is the largest candidate: ${fmt(s.table[s.i][s.j])}.`}</p>
      <p role="status">{frame.message}</p>
    </>
  }

  if (scene.id === 'final-answer') {
    const frame = beat?.frame ?? source.frames.at(-1)
    const s = frame.snapshot
    return <>
      <DpGrid snapshot={s} roleOf={(r, c) => (r === s.i && c === s.j ? 'current' : null)} />
      <Key items={[['current', 'bottom-right cell: both full lists']]} />
      <output aria-label="Answer">{`Answer: ${source.result}`}</output>
      <p role="status">{frame.message}</p>
    </>
  }

  if (scene.id === 'brute-force') return <>
    <Lists run={source} />
    <BruteForceCount run={source} />
  </>

  if (scene.id === 'single-best-pair') return <>
    <Lists run={source} />
    <ProductGrid run={source} />
  </>

  if (scene.id === 'memoised-recursion') {
    const snap = source.frames.at(-1).snapshot
    return <>
      <DpGrid snapshot={snap} roleOf={(r, c) => (r === snap.i && c === snap.j ? 'current' : null)} />
      <p>{`Each of the ${snap.i * snap.j} cells is computed once and then stored, so the cache is the table.`}</p>
    </>
  }

  return null
}
