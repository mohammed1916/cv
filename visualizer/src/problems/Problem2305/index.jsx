import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Every child starts with an empty bag total.' },
    { id: 'give', label: 'Give', description: 'Hand this bag to one child and recurse.' },
    { id: 'prune', label: 'Prune', description: 'This child cannot beat the best unfairness, so skip it.' },
    { id: 'leaf', label: 'Leaf', description: 'All bags are placed, so compare the unfairness.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest possible unfairness.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with cookies (bag sizes) and k (JSON)',
  url: 'https://leetcode.com/problems/fair-distribution-of-cookies/',
  complexity: 'O(k^n) worst case for n bags and k children, pruned by the best answer so far. The visualization caps n at 8 and k at 4.',
  question: "Distribute bags of cookies among k children to minimise the largest total any one child receives.",
  approaches: [
    { name: "Backtracking with pruning", intuition: "Assign each bag to each child in turn, skipping branches that cannot beat the best answer found so far.", time: "O(k^n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five bags, k 3', input: '{"cookies":[6,12,4,9,5],"k":3}' },
    { label: 'Eight bags, k 4', input: '{"cookies":[8,3,7,2,6,1,5,4],"k":4}' },
    { label: 'Two bags, equal sizes', input: '{"cookies":[3,3],"k":2}' },
    { label: 'All bags equal', input: '{"cookies":[5,5,5,5],"k":4}' },
    { label: 'Eight bags, extreme sizes', input: '{"cookies":[50,1,50,1,50,1,50,1],"k":4}' },
    { label: 'Long run: 8 bags', input: '{"cookies":[12,16,29,50,33,17,37,21],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Child totals" length={run.input.k} active={step.child}
      valueAt={index => step.totals[index]} roleAt={index => (index === step.child ? 'target' : '')} />
    <output aria-label="Best unfairness">{`Best so far: ${step.best ?? 'none'}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function FairCookies() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Bags are assigned one at a time. Any branch whose child total already reaches the best unfairness cannot improve it, so it is pruned.</p>
    <p>The unfairness of a full assignment is the largest child total, and the answer is the smallest such value.</p>
  </>} />
}
