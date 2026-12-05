import { EDGE_CASES, WORKED, sortedOf } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Colours follow the shared guided-learning palette used by the other guided problems.
const ACCEPTED = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const REJECTED = 'color-mix(in srgb, var(--warning) 35%, var(--surface2))'
const FREE = 'color-mix(in srgb, var(--primary) 18%, var(--surface2))'
const PLAIN = 'var(--surface)'

const cellBox = (background, bold = false) => ({
  minWidth: 46, padding: '4px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
  border: '1px solid var(--border)', borderRadius: 6, background, color: 'var(--text)', fontWeight: bold ? 700 : 400,
})
const smallLine = { display: 'block', minHeight: 14, fontSize: '0.75em', color: 'var(--text-muted)' }
const rowStyle = { display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }

// Adds a pointer name to an index; two pointers on one index read 'l, r'.
function place(pointers, index, name) {
  pointers[index] = pointers[index] ? `${pointers[index]}, ${name}` : name
  return pointers
}

// The ends of the window [left, right]; nothing is shown once the pointers have crossed.
function windowPointers(left, right) {
  const pointers = {}
  if (left <= right) {
    place(pointers, left, 'l')
    place(pointers, right, 'r')
  }
  return pointers
}

// One value cell. The small line under it names the pointer at this index and always gives the index.
function Cell({ value, index, pointer, fill = PLAIN, bold = false }) {
  return <span data-index={index} style={cellBox(fill, bold)}>
    <span style={{ display: 'block' }}>{value}</span>
    <small style={smallLine}>{pointer ? `${pointer} ` : ''}[{index}]</small>
  </span>
}

function ValueRow({ values, pointers = {}, fills = {}, label = 'Values' }) {
  return <div aria-label={label} style={rowStyle}>
    {values.map((value, i) => <Cell key={i} value={value} index={i} pointer={pointers[i]} fill={fills[i] ?? PLAIN} bold={Boolean(pointers[i])} />)}
  </div>
}

// A list of options (subsets, pairs, combinations), each coloured by whether it meets the target.
function Options({ options }) {
  return <div aria-label="Options" style={rowStyle}>
    {options.map((option, i) => <span key={i} style={cellBox(option.ok ? ACCEPTED : REJECTED)}>
      <span style={{ display: 'block' }}>{option.title}</span>
      <small style={smallLine}>{option.detail}</small>
    </span>)}
  </div>
}

function Tally({ options }) {
  const accepted = options.filter(option => option.ok).length
  return <p>Accepted: <output>{accepted}</output> of {options.length} options.</p>
}

function optionFor(items, target) {
  const low = items[0], high = items[items.length - 1]
  return { title: `[${items.join(', ')}]`, detail: `${low} + ${high} = ${low + high}`, ok: low + high <= target }
}

// Every nonempty subset of the values, with its smallest plus largest. Only used for small inputs.
function subsetOptions(nums, target) {
  const sorted = sortedOf(nums)
  const options = []
  for (let mask = 1; mask < 1 << sorted.length; mask++) {
    options.push(optionFor(sorted.filter((_, i) => mask & (1 << i)), target))
  }
  return options
}

// Every subset of the free values, each joined with the fixed minimum.
function combinationOptions(min, free, target) {
  const options = []
  for (let mask = 0; mask < 1 << free.length; mask++) {
    options.push(optionFor([min, ...free.filter((_, i) => mask & (1 << i))], target))
  }
  return options
}

// Largest index j >= i with sorted[i] + sorted[j] at most target, found by binary search; -1 if none.
function largestFit(sorted, i, target) {
  let lo = i, hi = sorted.length - 1, best = -1
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (sorted[i] + sorted[mid] <= target) {
      best = mid
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }
  return best
}

// Edge scenes: a fixed input, its ends, and every subset (small inputs) or the powers of two (largest input).
function EdgeVisual({ edge }) {
  const sorted = sortedOf(edge.nums)
  const n = edge.nums.length
  const small = n <= 4
  const options = small ? subsetOptions(edge.nums, edge.target) : null
  const powers = Array.from({ length: n }, (_, k) => 2 ** k)
  const total = powers.reduce((acc, p) => acc + p, 0)
  return <>
    <p>{`Sorted ends: ${sorted[0]} and ${sorted[n - 1]}. Target ${edge.target}.`}</p>
    <ValueRow values={sorted} pointers={windowPointers(0, n - 1)} label="Sorted values" />
    {small ? <>
      <Options options={options} />
      <Tally options={options} />
    </> : <>
      <div aria-label="Powers of two" style={rowStyle}>
        {powers.map((p, k) => <span key={k} style={cellBox(ACCEPTED)}>
          <span style={{ display: 'block' }}>{`2^${k}`}</span>
          <small style={smallLine}>{`= ${p}`}</small>
        </span>)}
      </div>
      <p>{`The powers add to ${total}, so the answer is ${edge.answer}.`}</p>
    </>}
  </>
}

// Pairs of ends for every i <= j. An accepted pair adds 2^(j - i - 1) subsets, or one when i = j.
function PairTable({ sorted, target }) {
  const cells = sorted.map((a, i) => sorted.map((b, j) => {
    if (j < i) return null
    const sum = a + b
    return { ok: sum <= target, count: i === j ? 1 : 2 ** (j - i - 1) }
  }))
  const total = cells.flat().reduce((acc, cell) => acc + (cell && cell.ok ? cell.count : 0), 0)
  return <>
    <table aria-label="Pairs of ends" style={{ borderCollapse: 'separate', borderSpacing: 4, fontFamily: 'monospace' }}>
      <thead><tr><th scope="col">ends</th>{sorted.map((v, j) => <th key={j} scope="col">{`${v} [${j}]`}</th>)}</tr></thead>
      <tbody>{sorted.map((a, i) => <tr key={i}>
        <th scope="row">{`${a} [${i}]`}</th>
        {cells[i].map((cell, j) => <td key={j} style={cell ? cellBox(cell.ok ? ACCEPTED : REJECTED) : {}}>
          {cell ? (cell.ok ? `+${cell.count}` : 'too big') : ''}
        </td>)}
      </tr>)}</tbody>
    </table>
    <p>{`Accepted pairs add ${total} subsets in total.`}</p>
  </>
}

// For each left end, the stop is the largest right end that fits. The stops never move right as the left end rises.
function Staircase({ sorted, target }) {
  return <table aria-label="Stop for each left end" style={{ borderCollapse: 'separate', borderSpacing: 4, fontFamily: 'monospace' }}>
    <thead><tr><th scope="col">left</th>{sorted.map((v, j) => <th key={j} scope="col">{`${v} [${j}]`}</th>)}</tr></thead>
    <tbody>{sorted.map((a, i) => {
      const stop = largestFit(sorted, i, target)
      return <tr key={i}>
        <th scope="row">{`${a} [${i}]`}</th>
        {sorted.map((b, j) => {
          if (j < i) return <td key={j} />
          const ok = a + b <= target
          const isStop = j === stop
          return <td key={j} style={cellBox(ok ? ACCEPTED : REJECTED, isStop)}>{isStop ? 'stop' : ok ? 'fits' : 'no'}</td>
        })}
      </tr>
    })}</tbody>
  </table>
}

// Implementation scenes draw the frame the walkthrough is showing: the pointers, the sum, the free window and the total.
function ImplVisual({ id, beat, run }) {
  if (!beat?.step) return <p>This step does not run for the current input.</p>
  const { sorted, left, right, sum, add, total } = beat.step.snapshot
  const target = run.input.target
  const closed = left > right

  if (id === 'impl-start') return <>
    <ValueRow values={sorted} pointers={windowPointers(left, right)} label="Sorted values" />
    <p>{`Target ${target}. The pointers start at the two ends.`}</p>
  </>

  if (id === 'impl-shrink') return <>
    <ValueRow values={sorted} pointers={windowPointers(left, right)} fills={{ [left]: REJECTED, [right]: REJECTED }} label="Sorted values" />
    <Options options={[{ title: `${sorted[left]} + ${sorted[right]}`, detail: `${sum} > ${target}`, ok: false }]} />
    <p>{`The right pointer moves from index ${right} to index ${right - 1}.`}</p>
  </>

  if (id === 'impl-count') {
    const fills = { [left]: ACCEPTED }
    for (let i = left + 1; i <= right; i++) fills[i] = FREE
    return <>
      <ValueRow values={sorted} pointers={windowPointers(left, right)} fills={fills} label="Sorted values" />
      <Options options={[{ title: `${sorted[left]} + ${sorted[right]}`, detail: `${sum} <= ${target}`, ok: true }]} />
      <p>{`${right - left} free positions give 2^${right - left} = ${add} subsets. Running total ${total}.`}</p>
    </>
  }

  // impl-done: the pointers have crossed, and each counted window contributed one power of two.
  const adds = run.frames.filter(frame => frame.phase === 'count').map(frame => frame.snapshot.add)
  return <>
    <ValueRow values={sorted} pointers={{}} label="Sorted values" />
    <div aria-label="Added powers" style={rowStyle}>
      {adds.map((value, i) => <Cell key={i} value={value} index={i} fill={ACCEPTED} />)}
    </div>
    <p>{`Total ${total}, modulo 1,000,000,007.`}</p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const worked = sortedOf(WORKED.nums)

  if (EDGE_CASES[id]) return <EdgeVisual edge={EDGE_CASES[id]} />

  if (id.startsWith('impl-')) return <ImplVisual id={id} beat={beat} run={run} />

  if (id === 'input-output') return <>
    <div aria-label="Input values" style={rowStyle}>
      {run.input.nums.map((value, i) => <Cell key={i} value={value} index={i} />)}
    </div>
    <p>{`Target ${run.input.target}`}</p>
    <p>Output: <output>{run.result}</output></p>
  </>

  if (id === 'expected-result') {
    const options = subsetOptions(WORKED.nums, WORKED.target)
    return <>
      <p>{`Worked example: values [${WORKED.nums.join(', ')}], target ${WORKED.target}.`}</p>
      <Options options={options.filter(option => option.ok)} />
      <p>Result: <output>{options.filter(option => option.ok).length}</output></p>
    </>
  }

  if (id === 'intuition-sort') return <>
    <p>Original order</p>
    <div aria-label="Original order" style={rowStyle}>
      {WORKED.nums.map((value, i) => <Cell key={i} value={value} index={i} />)}
    </div>
    <p>After sorting</p>
    <ValueRow values={worked} pointers={windowPointers(0, worked.length - 1)} label="Sorted values" />
  </>

  if (id === 'intuition-shrink') {
    const left = 1, right = 3
    const options = []
    for (let i = left; i < right; i++) options.push({ title: `${worked[i]} + ${worked[right]}`, detail: `${worked[i] + worked[right]} > ${WORKED.target}`, ok: false })
    return <>
      <ValueRow values={worked} pointers={windowPointers(left, right)} fills={{ [left]: REJECTED, [right]: REJECTED }} label="Sorted values" />
      <p>{`Every left value from index ${left} on, paired with ${worked[right]}, is above ${WORKED.target}.`}</p>
      <Options options={options} />
    </>
  }

  if (id === 'intuition-fixed-min') {
    const free = worked.slice(1)
    const options = combinationOptions(worked[0], free, WORKED.target)
    const fills = {}
    for (let i = 1; i < worked.length; i++) fills[i] = FREE
    return <>
      <ValueRow values={worked} pointers={{ 0: 'min', 3: 'max' }} fills={{ 0: ACCEPTED, ...fills }} label="Sorted values" />
      <p>Every combination of the free values, with 1 as the minimum:</p>
      <Options options={options} />
    </>
  }

  if (id === 'intuition-powers') {
    const free = worked.slice(1, 4)
    const exponents = Array.from({ length: free.length + 1 }, (_, k) => k)
    return <>
      <div aria-label="Free positions" style={rowStyle}>
        {free.map((value, i) => <Cell key={i} value={value} index={i + 1} fill={FREE} />)}
      </div>
      <div aria-label="Powers of two" style={rowStyle}>
        {exponents.map(k => <span key={k} style={cellBox(k === free.length ? ACCEPTED : PLAIN, k === free.length)}>
          <span style={{ display: 'block' }}>{`2^${k}`}</span>
          <small style={smallLine}>{`= ${2 ** k}`}</small>
        </span>)}
      </div>
      <p>{`${free.length} free positions give 2^${free.length} = ${2 ** free.length} subsets, added in one step.`}</p>
    </>
  }

  if (id === 'alt-brute-force') {
    const options = subsetOptions(WORKED.nums, WORKED.target)
    return <>
      <p>{`All ${options.length} nonempty subsets of the worked example:`}</p>
      <Options options={options} />
      <Tally options={options} />
    </>
  }

  if (id === 'alt-all-pairs') return <PairTable sorted={worked} target={WORKED.target} />

  if (id === 'alt-binary-search') return <>
    <ValueRow values={worked} label="Sorted values" />
    <Options options={worked.map((value, i) => {
      const stop = largestFit(worked, i, WORKED.target)
      return {
        title: `${value} [${i}]`,
        detail: stop >= 0 ? `largest fit ${worked[stop]} [${stop}]` : 'no partner fits',
        ok: stop >= 0,
      }
    })} />
  </>

  if (id === 'select-two-pointers') return <>
    <ValueRow values={worked} label="Sorted values" />
    <Staircase sorted={worked} target={WORKED.target} />
    <p>The stop never moves right, so one walk over the list finds every stop.</p>
  </>

  return <ValueRow values={worked} label="Sorted values" />
}
