import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3943,
  phases: [
    { id: 'start', label: 'Start', description: 'Queries run in order on the starting arrays.' },
    { id: 'update', label: 'Range add', description: 'Add val to every nums2 entry in the range.' },
    { id: 'count', label: 'Count pairs', description: 'Look up how many nums2 values complete each nums1 value to tot.' },
    { id: 'done', label: 'Return', description: 'Report every type 2 answer in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"nums1": [...], "nums2": [...], "queries": [[1, x, y, val] | [2, tot], ...]}',
  url: 'https://leetcode.doocs.org/en/lc/3943/',
  complexity: 'O(n2 + n1) per type 2 query plus O(length) per type 1 query. The visualization caps the sizes at 4 and 8.',
  question: "Handle range increments on one array and sum-count queries on another, answering each query with matching values.",
  approaches: [
    { name: "Direct updates with a frequency table", intuition: "Apply each range increment directly, and answer each sum query by counting matches in a frequency table.", time: "O(n2 + n1) per sum query, O(length) per update", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums1":[1,2],"nums2":[3,4],"queries":[[2,5],[1,0,0,2],[2,5]]}' },
    { label: 'Example 3', input: '{"nums1":[2,5,8,4],"nums2":[1,3,8],"queries":[[2,9],[1,1,2,1],[2,10]]}' },
    { label: 'Single entries', input: '{"nums1":[1],"nums2":[2],"queries":[[2,1]]}' },
    { label: 'Equal entries', input: '{"nums1":[4,4],"nums2":[4,4],"queries":[[1,0,1,4],[2,40]]}' },
    { label: 'Largest sizes and totals', input: '{"nums1":[9,9,9,9],"nums2":[9,9,9,9,9,9,9,9],"queries":[[2,40],[1,0,7,1],[2,1]]}' },
    { label: 'Long run: 8 queries', input: '{"nums1":[3,7,5,6],"nums2":[8,2,8,5,7,6,7,2],"queries":[[1,0,7,6],[2,9],[1,0,7,5],[2,8],[1,0,7,7],[2,14],[1,0,7,7],[2,12]]}' },
  ],
}

const renderTrace = ({ step }) => <>
    <IndexedSequence label="nums2 (after updates so far)" length={step.nums2.length} valueAt={j => step.nums2[j]} active={-1} />
    <output aria-label="Answers so far">{`Answers: [${step.answers.join(', ')}]. ${step.message}`}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function NumberOfPairsAfterIncrement() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Each type 2 query needs the count of nums2 values equal to tot minus each nums1 value, so a frequency table answers it with one lookup per nums1 entry.</p>
    <p>Type 1 queries change nums2 directly, which keeps the frequency table current for the next query.</p>
  </>} />
}
