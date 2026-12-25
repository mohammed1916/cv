import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Order the nodes so children come before parents.' },
    { id: 'node', label: 'Node', description: 'Merge the children and add this node value when its digits are distinct.' },
    { id: 'done', label: 'Complete', description: 'Sum the best score of every subtree.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with vals and par (JSON)',
  url: 'https://leetcode.com/problems/maximum-good-subtree-score/',
  complexity: 'O(n * 2^10 * merges) with digit masks. The visualization caps the tree at 8 nodes.',
  question: "In a rooted tree with node values, pick a connected subtree whose chosen digits are all distinct and maximize the total value.",
  approaches: [
    { name: "Bottom-up digit masks", intuition: "Process children before parents and merge the best score for each digit mask inside each subtree.", time: "O(n * 2^10 * merges)", space: "O(n * 2^10)" },
  ],
  examples: [
    { label: 'Own: four node tree', input: '{"vals":[5,2,7,1],"par":[-1,0,0,2]}' },
    { label: 'Own: star of three', input: '{"vals":[9,4,6],"par":[-1,0,0]}' },
    { label: 'Single node', input: '{"vals":[7],"par":[-1]}' },
    { label: 'Equal values in a pair', input: '{"vals":[12,12],"par":[-1,0]}' },
    { label: 'Every value repeats a digit', input: '{"vals":[11,22,333],"par":[-1,0,1]}' },
    { label: 'Long run: 8 nodes', input: '{"vals":[617,798,101,93,935,921,950,171],"par":[-1,0,1,0,0,2,2,6]}' },
    { label: 'Largest values allowed', input: '{"vals":[999,987,654,321],"par":[-1,0,1,2]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Node values" length={run.input.vals.length} valueAt={i => run.input.vals[i]} active={step.node ?? -1} />
  <output aria-label="Best">{step.node === null ? 'Sum not known yet' : `maxScore of node ${step.node}: ${step.best}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumGoodSubtreeScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A good subset uses each digit at most once, so each subtree is summarized by which digits it uses and the best score for that set.</p>
  </>} />
}
