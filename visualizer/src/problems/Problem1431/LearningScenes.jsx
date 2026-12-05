// Scenes for the guided story. Requirement scenes show their fixed example; other scenes show the current run.
import { buildTrace } from './algorithm'
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const EDGE_KEY = Object.fromEntries(Object.entries(EDGE_SCENES).map(([id, { example }]) => [id, example]))
const BAR_AREA = 110 // pixel height of the tallest bar

// One value chip. Hot chips use the primary colour so the highlighted value stands out.
const chip = (hot, extra = {}) => ({
  minWidth: 30, textAlign: 'center', fontFamily: 'monospace', fontSize: 12, padding: '3px 4px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  ...extra,
})

// A labelled row of chips. hot(index) decides which chips are highlighted.
function ChipRow({ label, values, hot = () => false }) {
  return <div style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '4px 0' }}>
    <span style={{ width: 96, fontFamily: 'monospace', fontSize: 12, color: 'var(--text)' }}>{label}</span>
    {values.map((value, index) => <span key={index} style={chip(hot(index))}>{String(value)}</span>)}
  </div>
}

// One column per child. The dark part is the original count, the light part on top is the extra,
// and the dashed line is the greatest original count that every child is compared with.
function ChildColumns({ input, flags = [], current = null, best }) {
  const { candies, extraCandies } = input
  const top = Math.max(1, best, ...candies.map(count => count + extraCandies))
  const px = value => Math.round((value / top) * BAR_AREA)
  return <figure aria-label="Bars per child: original count, with the extra on top" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'stretch', overflowX: 'auto' }}>
      {candies.map((count, child) => {
        const isCurrent = child === current
        const flag = child < flags.length ? flags[child] : null
        return <div key={child} style={{ flex: 1, minWidth: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: current !== null && child > current ? 0.45 : 1 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text)', height: 18 }}>{count + extraCandies}</span>
          <div style={{ position: 'relative', width: '70%', height: BAR_AREA, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden', borderRadius: 4, background: 'var(--surface)', border: isCurrent ? '2px solid var(--primary)' : '1px solid var(--border)' }}>
            {extraCandies > 0 && <div style={{ height: px(extraCandies), background: 'var(--primary)', opacity: 0.35 }} />}
            <div style={{ height: px(count), background: 'var(--text)', opacity: 0.35 }} />
            <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: px(best), borderTop: '2px dashed var(--primary)' }} />
          </div>
          <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text)', marginTop: 4, fontWeight: isCurrent ? 700 : 400 }}>child {child}</span>
          <span style={{ fontSize: 11, color: 'var(--text)' }}>{flag === null ? '' : flag ? 'flag yes' : 'flag no'}</span>
        </div>
      })}
    </div>
    <figcaption style={{ fontSize: 12, color: 'var(--text)' }}>
      Dark bar: original count. Light top: extra candies. Dashed line: greatest original count {best}.
    </figcaption>
  </figure>
}

// One row per child: the count, the count after the extra, and the flag once it is known.
function ChildTable({ input, flags = [], current = null, best }) {
  return <table className="guided-table">
    <thead><tr><th>Child</th><th>Count</th><th>Count + extra</th><th>Flag</th></tr></thead>
    <tbody>{input.candies.map((count, child) => <tr key={child} aria-current={current === child ? 'step' : undefined}
      style={{ fontWeight: current === child ? 700 : 400 }}>
      <td>{child}</td><td>{count}</td><td>{count + input.extraCandies}{best !== undefined && count + input.extraCandies >= best ? ' (at least the bar)' : ''}</td>
      <td>{child < flags.length ? String(flags[child]) : '—'}</td>
    </tr>)}</tbody>
  </table>
}

// Brute force: each row is one full rescan after giving the extra to that child. The bold cell is the child
// being tested, and the highlighted cells are the largest total found by that scan.
function ScanGrid({ input }) {
  const { candies, extraCandies } = input
  return <div aria-label="Rescans for each child" style={{ margin: '8px 0', overflowX: 'auto' }}>
    {candies.map((_, row) => {
      const totals = candies.map((count, col) => (col === row ? count + extraCandies : count))
      const peak = Math.max(...totals)
      return <div key={row} style={{ display: 'flex', gap: 3, alignItems: 'center', margin: '3px 0' }}>
        <span style={{ width: 70, fontFamily: 'monospace', fontSize: 12, color: 'var(--text)' }}>scan {row}</span>
        {totals.map((total, col) => <span key={col} style={chip(total === peak, { outline: col === row ? '2px solid var(--primary)' : 'none' })}>{total}</span>)}
      </div>
    })}
  </div>
}

// Sort a copy: the original order, then the copy sorted largest first, so the top value is the bar.
function SortedCopy({ candies, best }) {
  const order = candies.map((count, index) => ({ count, index })).sort((a, b) => b.count - a.count || a.index - b.index)
  return <div aria-label="Original and sorted copy" style={{ margin: '8px 0' }}>
    <ChipRow label="original" values={candies} hot={index => candies[index] === best} />
    <ChipRow label="sorted copy" values={order.map(item => item.count)} hot={index => index === 0} />
    <ChipRow label="bar read" values={[`child ${order[0].index}`]} hot={() => true} />
  </div>
}

// Without the extra, the check is count >= bar; with the extra, it is count + extra >= bar.
function BareAndExtra({ input, best }) {
  const bare = input.candies.map(count => count >= best)
  const withExtra = input.candies.map(count => count + input.extraCandies >= best)
  return <div aria-label="Count alone versus count with the extra" style={{ margin: '8px 0' }}>
    <ChipRow label="child" values={input.candies.map((_, child) => child)} />
    <ChipRow label="count alone" values={bare} hot={index => bare[index]} />
    <ChipRow label="with extra" values={withExtra} hot={index => withExtra[index]} />
  </div>
}

// Rough operation counts for the approaches, computed from the number of children in this run.
function ApproachCost({ n }) {
  const rows = [
    { label: 'brute force', value: n * n },
    { label: 'sort a copy', value: n * Math.max(1, Math.ceil(Math.log2(n))) },
    { label: 'one maximum', value: n },
  ]
  const top = Math.max(...rows.map(row => row.value))
  return <div aria-label="Rough operation count for each approach" style={{ margin: '8px 0' }}>
    <p style={{ fontSize: 12, color: 'var(--text)' }}>Rough operation counts for {n} children.</p>
    {rows.map(row => <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 48px', gap: 8, alignItems: 'center', fontFamily: 'monospace', fontSize: 12, color: 'var(--text)', margin: '3px 0' }}>
      <span>{row.label}</span>
      <div style={{ height: 12, borderRadius: 4, background: 'var(--surface2)', border: '1px solid var(--border)' }}>
        <div style={{ width: `${(row.value / top) * 100}%`, height: '100%', borderRadius: 4, background: row.label === 'one maximum' ? 'var(--primary)' : 'var(--text)', opacity: row.label === 'one maximum' ? 1 : 0.35 }} />
      </div>
      <span>{row.value}</span>
    </div>)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edgeKey = EDGE_KEY[id]
  if (edgeKey) {
    const input = edgeExamples[edgeKey]
    const trace = buildTrace(input)
    const best = trace.frames[1].snapshot.best
    return <>
      <p>Example: candies {JSON.stringify(input.candies)}, extra {input.extraCandies}. Greatest original count: <strong>{best}</strong>.</p>
      <ChildColumns input={input} flags={trace.result} best={best} />
      <ChildTable input={input} flags={trace.result} best={best} />
      <p role="status">Flags: {JSON.stringify(trace.result)}</p>
    </>
  }
  if (!run) return null
  const best = Math.max(...run.input.candies)
  if (id === 'input-output') return <>
    <p>{run.input.candies.length} children, extra candies {run.input.extraCandies}.</p>
    <ChildColumns input={run.input} best={best} />
    <ChildTable input={run.input} best={best} />
  </>
  if (id === 'expected-flags') return <>
    <p>Greatest original count: <strong>{best}</strong>. Flag = count + extra is at least {best}.</p>
    <ChildColumns input={run.input} flags={run.result} best={best} />
    <ChildTable input={run.input} flags={run.result} best={best} />
  </>
  if (id === 'walkthrough') {
    const snapshot = beat?.step?.snapshot
    return <>
      <ChildColumns input={run.input} flags={snapshot?.flags ?? []} current={snapshot?.current ?? null} best={best} />
      <p role="status">{beat?.step?.message ?? 'Walk through the trace one frame at a time.'}</p>
    </>
  }
  if (id === 'intuition-one-target') return <>
    <ChildColumns input={run.input} best={best} />
    <ChipRow label="at the bar" values={run.input.candies} hot={index => run.input.candies[index] === best} />
  </>
  if (id === 'intuition-add-first') return <>
    <ChildColumns input={run.input} best={best} />
    <BareAndExtra input={run.input} best={best} />
  </>
  if (id === 'intuition-ties-count') {
    const totals = run.input.candies.map(count => count + run.input.extraCandies)
    const ties = totals.filter(total => total === best).length
    return <>
      <ChildColumns input={run.input} best={best} />
      <ChipRow label="with extra" values={totals} hot={index => totals[index] === best} />
      <p role="status">{ties} {ties === 1 ? 'child reaches' : 'children reach'} exactly the bar of {best}{ties > 0 ? ', and a tie is still flagged.' : '.'}</p>
    </>
  }
  if (id === 'alt-brute-force') return <>
    <p>Each row rescans every child after the extra goes to the bold child.</p>
    <ScanGrid input={run.input} />
  </>
  if (id === 'alt-sort-copy') return <SortedCopy candies={run.input.candies} best={best} />
  if (id === 'alt-single-max') return <>
    <ChipRow label="counts" values={run.input.candies} hot={index => run.input.candies[index] === best} />
    <ChildColumns input={run.input} best={best} />
  </>
  if (id === 'selection-chosen') return <ApproachCost n={run.input.candies.length} />
  if (id.startsWith('impl-')) {
    const current = beat?.step?.snapshot?.current ?? null
    const flags = beat?.step?.snapshot?.flags ?? []
    return <>
      <ChildColumns input={run.input} flags={flags} current={current} best={best} />
      <ChildTable input={run.input} flags={flags} current={current} best={best} />
      <p role="status">{beat?.step?.message ?? 'Nothing is tested yet.'}</p>
    </>
  }
  return <>
    <ChildColumns input={run.input} flags={run.result} best={best} />
    <ChildTable input={run.input} flags={run.result} best={best} />
  </>
}
