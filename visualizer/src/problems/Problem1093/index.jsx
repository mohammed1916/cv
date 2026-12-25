import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

// Builds the 256-entry count JSON from [value, count] pairs.
const countsJson = pairs => {
  const count = Array(256).fill(0)
  for (const [value, times] of pairs) count[value] = times
  return JSON.stringify(count)
}

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Add up the counts to get the number of samples.' },
    { id: 'scan', label: 'Scan values', description: 'Visit each value with a count to track min, max, sum and mode.' },
    { id: 'median', label: 'Mean and median', description: 'Divide the sum by the total and find the middle sample.' },
    { id: 'done', label: 'Return', description: 'Return min, max, mean, median and mode.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Counts for values 0 to 255 (JSON array of 256 integers)',
  url: 'https://leetcode.com/problems/statistics-from-a-large-sample/',
  complexity: 'O(256 + total) time and O(1) extra space. The visualization caps the total at 200 samples.',
  question: "From a frequency table of samples with values 0 to 255, compute the minimum, maximum, mean, median and mode.",
  intuition: "We do this step and repeat it for each value that has samples, until every value has been scanned and the statistics are known.",
  approaches: [
    { name: "Counted scan", intuition: "Walk the counts once; the median uses the middle positions of the cumulative counts.", time: "O(256 + total)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: countsJson([[1, 1], [2, 3], [3, 4]]) },
    { label: 'Single value', input: countsJson([[7, 1]]) },
    { label: 'Odd total', input: countsJson([[5, 2], [9, 1]]) },
    { label: 'Extreme values 0 and 255', input: countsJson([[0, 1], [255, 2]]) },
    { label: 'Mode at a high value', input: countsJson([[10, 3], [200, 4]]) },
    { label: 'Largest single count', input: countsJson([[0, 1], [128, 60], [255, 2]]) },
    { label: 'Total of 200 samples', input: countsJson([[1, 60], [2, 59], [3, 59], [4, 22]]) },
    { label: 'Long run: 12 values, 117 samples', input: countsJson([[1, 10], [25, 4], [58, 10], [91, 5], [154, 14], [164, 30], [172, 7], [173, 12], [224, 5], [233, 1], [239, 4], [240, 15]]) },
  ],
}

// The sorted sample, written out from the counts so the middle sample(s) can be shown directly.
function expandCounts(counts) {
  const sorted = []
  counts.forEach((c, v) => { for (let k = 0; k < c; k++) sorted.push(v) })
  return sorted
}

export default function LargeSample() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Sample counts by value" length={256} valueAt={i => run.input[i]}
      active={step.value ?? -1} roleAt={i => (run.input[i] > 0 ? 'has samples' : '')} />
    <IndexedSequence label="Sorted sample, written out from the counts" length={expandCounts(run.input).length} valueAt={i => expandCounts(run.input)[i]}
      active={-1} roleAt={i => { const sorted = expandCounts(run.input); const total = sorted.length; const mid = total % 2 ? [(total - 1) / 2] : [total / 2 - 1, total / 2]; return mid.includes(i) ? 'median' : '' }} />
    <output aria-label="Median samples">{(() => { const sorted = expandCounts(run.input); const total = sorted.length; const mid = total % 2 ? [(total - 1) / 2] : [total / 2 - 1, total / 2]; return `Median from sorted positions ${mid.map(k => k + 1).join(" and ")} of ${total}: values ${mid.map(k => sorted[k]).join(" and ")}`; })()}</output>
    <output aria-label="Statistics state">{step.message}</output>
    {step.phase === 'done' && <output aria-label="Statistics result">Result: [{run.result.join(', ')}]</output>}
  </>} renderReasoning={() => <>
    <p>Values are already sorted by their index, so the counts describe the sorted sample without expanding it.</p>
    <p>The median is found by walking the counts until the wanted sorted position is passed.</p>
    <p>For an even total, the median averages the two middle samples, which may be equal or differ by one or more.</p>
  </>} />
}
