import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Compute the total value of the tree.' },
    { id: 'skip', label: 'Skip count', description: 'This many parts cannot have equal sums.' },
    { id: 'try', label: 'Try split', description: 'Set the target sum for each part.' },
    { id: 'cut', label: 'Cut part', description: 'A subtree sums exactly to the target, so cut above it.' },
    { id: 'fail', label: 'Split fails', description: 'A subtree exceeds the target.' },
    { id: 'found', label: 'Answer', description: 'A split works; report the deletable edges.' },
    { id: 'done', label: 'Complete', description: 'No split works.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree as JSON: nums, edges',
  url: 'https://leetcode.com/problems/create-components-with-same-value/',
  complexity: 'O(n * d(S)) time for the splits tried, where S is the total value. The visualization caps input at 10 vertices.',
  question: "Cut a tree at some edges so that every resulting component has the same value sum, and maximise the number of components.",
  approaches: [
    { name: "Try divisors of the total", intuition: "Each valid component count divides the total value, so try each divisor and check greedily from the leaves.", time: "O(n * d(S))", space: "O(n)" },
  ],
  examples: [
    { label: 'Five vertices', input: '{"nums":[4,1,7,2,7],"edges":[[0,2],[2,1],[2,3],[3,4]]}' },
    { label: 'Two parts', input: '{"nums":[3,3,3],"edges":[[0,1],[1,2]]}' },
    { label: 'Single vertex', input: '{"nums":[9],"edges":[]}' },
    { label: 'Equal values', input: '{"nums":[2,2,2,2],"edges":[[0,1],[0,2],[0,3]]}' },
    { label: 'Largest values', input: '{"nums":[9,9,9,9,9,9,9,9,9,9],"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]}' },
    { label: 'Long run: 10 vertices', input: '{"nums":[5,3,8,9,7,9,4,4,7,1],"edges":[[0,1],[0,2],[2,3],[3,4],[2,5],[5,6],[0,7],[1,8],[1,9]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const tags = {}
    run.input.nums.forEach((value, id) => { tags[id] = `${step.left[id]} of ${value}` })
    return <>
      <GraphTraversalView title="Tree (remaining sum per vertex)" n={run.input.nums.length} edges={run.input.edges}
        current={step.node} done={step.cutNodes} tags={tags} />
      <output aria-label="Split status">
        {step.k === null ? 'No split chosen yet' : step.target === null ? `k = ${step.k}: skipped` : `k = ${step.k}, target ${step.target}, cuts ${step.cuts}`}
      </output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CreateComponentsWithSameValue() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>If the tree splits into k components of equal sum, the total must be k times that sum, so only divisors of the total are candidates.</p>
    <p>Each candidate is checked bottom-up: a subtree whose remaining sum equals the target is cut, and one above the target rejects the split.</p>
  </>} />
}
