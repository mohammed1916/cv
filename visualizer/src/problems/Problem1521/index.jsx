import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'build', label: 'Build table', description: 'Fill each level with ANDs of blocks twice as long as the level below.' },
    { id: 'search', label: 'Search r', description: 'For each left end, binary search the first right end whose AND reaches the target.' },
    { id: 'record', label: 'Record', description: 'Compare the closest candidates on both sides of the target.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest distance to the target.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with "arr" (0 to 1023, up to 12 values) and "target"',
  url: 'https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/',
  complexity: 'O(n log n) to build the sparse table and O(n log n) binary-search queries; each AND range query is O(1).',
  question: "Find the subarray whose bitwise AND is closest to a target value.",
  approaches: [
    { name: "Sparse table with binary search", intuition: "Build AND ranges of doubling length, then binary search the closest end for each start.", time: "O(n log n) to build, O(n log n) queries", space: "O(n log n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"arr":[9,12,3,7,1],"target":5}' },
    { label: 'Powers of two', input: '{"arr":[1,2,4,8,16],"target":0}' },
    { label: 'Single value', input: '{"arr":[7],"target":2}' },
    { label: 'Repeated values', input: '{"arr":[6,6,6],"target":6}' },
    { label: 'Zero target', input: '{"arr":[0,0,0],"target":0}' },
    { label: 'Maximum values', input: '{"arr":[1023,512,1023],"target":1023}' },
    { label: 'Long run: 12 values', input: '{"arr":[35,342,673,144,266,530,284,379,901,903,207,361],"target":300}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const arr = run.input.arr
    const l = step.l ?? -1
    const inRange = index => l >= 0 && step.lo !== undefined && index >= l && index <= (step.mid ?? step.first ?? l)
    const roleAt = index => {
      if (index === l) return 'l'
      if (step.mid !== undefined && index === step.mid) return 'r'
      if (step.first !== undefined && step.first !== -1 && index === step.first) return 'r'
      if (inRange(index)) return 'window'
      return ''
    }
    return <>
      <IndexedSequence label="Array" length={arr.length} valueAt={index => arr[index]} active={l >= 0 ? l : -1} roleAt={roleAt} />
      <section aria-label="Sparse table">
        <h3>Sparse table (AND of blocks of 2^level)</h3>
        <table>
          <tbody>{step.table.map((row, level) => <tr key={level}>
            <th scope="row">level {level}</th>
            {row.map((value, index) => <td key={index}>{value}</td>)}
          </tr>)}</tbody>
        </table>
      </section>
      {step.lo !== undefined && step.l >= 0 && <AnswerRangeBar title={`Search for the smallest r with AND at most ${run.input.target} (left end ${l})`}
        min={l} max={arr.length - 1} low={step.lo} high={step.hi} probe={step.mid ?? null} verdict={step.value !== undefined ? step.value <= run.input.target : null} />}
      <output aria-label="Best distance">{`Best distance so far: ${Number.isFinite(step.best) ? step.best : '∞'}`}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ClosestToTarget() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Taking AND over a longer subarray can only clear bits, so the value falls as r grows. Binary search finds the first r where it is at most the target.</p>
    <p>The sparse table answers any AND range in constant time, because the two overlapping power-of-two blocks cover the range and AND is idempotent.</p>
  </>} />
}
