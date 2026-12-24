import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import BlockProductView from './BlockProductView'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Blocks', description: 'Block k takes the next k integers.' },
    { id: 'multiply', label: 'Multiply', description: 'Fold the next integer into the block product.' },
    { id: 'add', label: 'Add', description: 'Add the finished block product to the total.' },
    { id: 'done', label: 'Result', description: 'Report the sum modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (1 to 8 in this visualization)',
  url: 'https://leetcode.com/problems/sum-of-increasing-product-blocks/',
  complexity: 'O(n^2) time and O(1) extra space: block k has k integers, and n blocks hold about n squared over two integers in total.',
  question: "Build blocks of growing length from consecutive integers, multiply each block, and add the products modulo a prime.",
  approaches: [
    { name: "Build each block directly", intuition: "Multiply the integers of each block in turn and add the results.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four blocks', input: '{"n":4}' },
    { label: 'Six blocks', input: '{"n":6}' },
    { label: "One block", input: "{\"n\":1}" },
    { label: "Two blocks", input: "{\"n\":2}" },
    { label: "Largest n", input: "{\"n\":8}" },
    { label: "Long run: LCG n", input: "{\"n\":8}" },
  ],
}

const renderVisualStep = ({ run, step }) => <BlockProductView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SumOfIncreasingProductBlocks() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p>Products are reduced modulo 1000000007 after every multiplication, so the running values stay small.</p>
    {run ? <p>Final answer: {run.result}.</p> : null}
  </>} />
}
