import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Order the items by profit, largest first.' },
    { id: 'take', label: 'Take k', description: 'Take the first k items.' },
    { id: 'dup', label: 'Duplicates', description: 'Find chosen items that repeat a category.' },
    { id: 'best', label: 'Start score', description: 'Score the first k items.' },
    { id: 'skip', label: 'Skip', description: 'Skip items that add nothing new.' },
    { id: 'swap', label: 'Swap', description: 'Swap the weakest duplicate for a new category.' },
    { id: 'update', label: 'Update', description: 'Record the best elegance so far.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum elegance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with items ([profit, category] pairs) and k (JSON)',
  url: 'https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/',
  complexity: 'O(n log n) time for sorting, then one pass. The visualization caps n at 8.',
  question: "Choose k items to maximize total profit plus the square of the number of distinct categories among them.",
  approaches: [
    { name: "Greedy swap with sorted profits", intuition: "Start with the top k profits; then swap in new categories for duplicate items with the smallest profit loss.", time: "O(n log n)", space: "O(n)" },
    { name: "Try each category count", intuition: "For each distinct-category count, choose the best items with that many categories.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five items across four categories', input: '{"items":[[4,1],[9,2],[2,3],[6,1],[7,4]],"k":3}' },
    { label: 'Swap case', input: '{"items":[[5,1],[5,1],[3,2]],"k":2}' },
    { label: "Single item", input: "{\"items\":[[4,2]],\"k\":1}" },
    { label: "Equal profits by category", input: "{\"items\":[[5,1],[5,2],[5,3],[5,4]],\"k\":4}" },
    { label: "Largest profits", input: "{\"items\":[[10,4],[10,4],[10,1],[10,2],[10,3],[10,4],[10,1],[10,2]],\"k\":8}" },
    { label: "Long run: 8 seeded items", input: "{\"items\":[[1,4],[8,1],[5,2],[6,3],[7,4],[2,1],[5,2],[6,3]],\"k\":5}" },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Items by profit (profit, category)" length={run.sorted.length}
      valueAt={i => `${run.sorted[i].profit}, cat ${run.sorted[i].category}`}
      active={step.cursor} roleAt={i => (step.chosen[i] ? 'chosen' : 'left out')} />
    <output aria-label="Elegance">{`Total profit ${step.total}, distinct ${step.distinct}, elegance ${step.total + step.distinct ** 2}, best ${step.best}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumElegance() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Elegance is total profit plus the square of the distinct categories. Start with the k most profitable items, then trade a duplicate for an unused category whenever that raises the score.</p>
    <p>Each trade gives up the least profitable duplicate, because the chosen items are sorted and that one costs the least.</p>
  </>} />
}
