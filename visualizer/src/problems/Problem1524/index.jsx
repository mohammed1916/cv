import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import FrequencyCountTable from '../../components/shared/FrequencyCountTable'
import RecordStateTable from '../../components/shared/RecordStateTable'
import StateTransitionDiagram from '../../components/shared/StateTransitionDiagram'
import './Visual1524.css'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const LONG_RUN = JSON.stringify(Array.from({ length: 24 }, (_, i) => ((i * 7 + 3) % 20) + 1))

const definition = {
  number: '1524',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of positive integers',
  url: 'https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/',
  complexity: 'O(n) time and O(1) space: only the counts of even and odd prefix parities are kept.',
  question: "Count subarrays with an odd sum.",
  approaches: [
    { name: "Prefix parity counts", intuition: "Count how many earlier prefixes have even and odd parity; each odd-parity prefix pairs with the even ones.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed run', input: '[4,7,2,9,6]' },
    { label: 'Pair of values', input: '[8,5]' },
    { label: 'Repeated odd values', input: '[9,9,9]' },
    { label: 'Ends at the limit', input: '[5,100]' },
    { label: 'Mostly even, one odd', input: '[2,4,6,1,8,10]' },
    { label: 'Long run: 24 values', input: LONG_RUN },
  ],
}

const renderVisual = ({ run, step }) => {
    const { index = -1, parity = 0, odd = 0, even = 0, total = 0, added = 0 } = step.snapshot ?? {}
    const arr = run.input.arr
    // prefix[k] is the parity of the sum of the first k values; prefix[0] is the empty prefix (even).
    const prefix = [0]
    arr.forEach((value, k) => prefix.push(prefix[k] ^ (value & 1)))
    const current = index >= 0 ? index + 1 : 0
    // The transition taken by this step: from the parity before the value to the parity after it.
    const fromState = current > 0 ? (prefix[current - 1] ? 'odd' : 'even') : null
    const toState = current > 0 ? (prefix[current] ? 'odd' : 'even') : null
    // History: the start row and one row per value, up to the current step.
    const frames = run.frames
    const here = Math.max(0, frames.indexOf(step))
    const history = frames.slice(0, here + 1)
      .filter(frame => frame.phase === 'start' || frame.phase === 'record')
      .map(frame => ({
        value: frame.snapshot.value ?? 'start',
        parity: frame.snapshot.parity,
        even: frame.snapshot.even,
        odd: frame.snapshot.odd,
        added: frame.snapshot.added ?? 0,
        total: frame.snapshot.total,
      }))
    const valueRole = i => (arr[i] % 2 ? 'odd' : 'even')
    const prefixRole = k => {
      if (k > current) return 'future'
      // While counting, earlier prefixes with the opposite parity form the odd-sum subarrays.
      if (step.phase === 'count' && k < current && prefix[k] !== prefix[current]) return 'pair'
      return prefix[k] ? 'odd' : 'even'
    }
    return <>
      <section className="pr1524-block pr1524-block--values">
        <h4>Values and prefix parity</h4>
        <IndexedSequence label="Values (parity)" length={arr.length} valueAt={i => arr[i]} active={index} roleAt={valueRole} />
        <IndexedSequence label="Prefix parity (k values before)" length={prefix.length} valueAt={k => (prefix[k] ? 'odd' : 'even')} active={current} roleAt={prefixRole} />
      </section>
      <section className="pr1524-block pr1524-block--states">
        <h4>State changes</h4>
        <StateTransitionDiagram
          title="Prefix parity states"
          width={420}
          height={200}
          nodes={[
            { id: 'even', label: 'Even', sub: `${even} stored`, x: 100, y: 120, active: parity === 0 },
            { id: 'odd', label: 'Odd', sub: `${odd} stored`, x: 320, y: 120, active: parity === 1 },
          ]}
          edges={[
            { from: 'even', to: 'odd', label: `odd value +${even}`, bend: -18, active: fromState === 'even' && toState === 'odd' },
            { from: 'odd', to: 'even', label: `odd value +${odd}`, bend: -18, active: fromState === 'odd' && toState === 'even' },
            { from: 'even', to: 'even', label: `even value +${odd}`, active: fromState === 'even' && toState === 'even' },
            { from: 'odd', to: 'odd', label: `even value +${even}`, active: fromState === 'odd' && toState === 'odd' },
          ]}
        />
        <p>The added count is the number of stored prefixes with the opposite parity to the new state.</p>
      </section>
      <section className="pr1524-block pr1524-block--counts">
        <h4>Stored prefixes and totals</h4>
        <FrequencyCountTable title="Stored prefixes by parity" entries={[['even', even], ['odd', odd]]} active={parity ? 'odd' : 'even'} emptyText="Only the empty prefix is stored." />
        <p>Odd-sum subarrays added here: <strong>{added}</strong> · Total: <strong>{total}</strong></p>
      </section>
      <section className="pr1524-block pr1524-block--history">
        <h4>History</h4>
        <RecordStateTable
          label="One row per value"
          columns={['value', 'parity', 'even', 'odd', 'added', 'total']}
          rows={history}
          activeRow={history.length - 1}
        />
      </section>
    </>
  }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function OddSumSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p><strong>Prefix sums:</strong> a subarray has odd sum exactly when its two prefix sums have different parity.</p>
    <p><strong>Counting pairs:</strong> at each position, every earlier prefix with the opposite parity closes an odd-sum subarray.</p>
    {step?.message && <p>{step.message}</p>}
  </>} />
}
