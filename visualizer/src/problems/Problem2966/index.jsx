import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Sort the values ascending.' },
    { id: 'group', label: 'Group', description: 'The next three values fit within k.' },
    { id: 'fail', label: 'Fail', description: 'A triple spans more than k.' },
    { id: 'done', label: 'Complete', description: 'Report the groups or the empty answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (3, 6, 9 or 12 integers) and k (JSON)',
  url: 'https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/',
  complexity: 'O(n log n) for the sort and one linear pass over the sorted values.',
  question: "Divide an array of length divisible by three into triples where each triple's range is at most k, or report that it is impossible.",
  approaches: [
    { name: "Sort and chunk", intuition: "Sort the values and cut them into consecutive groups of three, checking each group's range.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Nine values, k of four', input: '{"nums":[6,1,9,3,8,2,4,7,5],"k":4}' },
    { label: 'Example 2', input: '{"nums":[1,3,3,2,7,3],"k":3}' },
    { label: 'Smallest three', input: '{"nums":[1,1,1],"k":0}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4,4,4],"k":0}' },
    { label: 'Largest spread', input: '{"nums":[0,50,25,0,50,25,0,50,25,0,50,25],"k":50}' },
    { label: 'Impossible under k', input: '{"nums":[1,1,10],"k":2}' },
    { label: 'Long run: 12 values', input: '{"nums":[50,3,8,25,2,40,23,23,28,46,35,49],"k":12}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
    const sorted = [...run.input.nums].sort((a, b) => a - b)
    return <>
      <IndexedSequence label="Sorted values" length={sorted.length} valueAt={i => sorted[i]}
        active={step.at} roleAt={i => (step.at >= 0 && i >= step.at && i < step.at + 3 ? 'current triple' : '')} />
      <output aria-label="Groups so far">{`Groups formed: ${step.groups.length}`}</output>
    </>
  }

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function DivideWithMaxDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Once the values are sorted, the three values with the smallest spread are always neighbours, so consecutive triples are the only candidates to check.</p>
    <p>If any triple spans more than k, no arrangement can succeed, and the answer is an empty array.</p>
  </>} />
}
