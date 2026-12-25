import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'The empty prefix costs nothing.' },
    { id: 'position', label: 'Position', description: 'Extend every word that matches at this position.' },
    { id: 'done', label: 'Complete', description: 'Report the cost of the whole target.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object {"target": string, "words": [...], "costs": [...]}',
  url: 'https://leetcode.com/problems/construct-string-with-minimum-cost/',
  complexity: 'O(n * w * L) time for n target letters, w words and word length L. The visualization caps the target at 20 letters.',
  question: "Build a target string from the cheapest set of words, where each word can be reused and costs a fixed amount.",
  approaches: [
    { name: "Shortest path over prefixes", intuition: "The cheapest way to build a prefix extends a shorter settled prefix by one matching word.", time: "O(n * w * L)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six letters, four words', input: '{"target":"nnopqr","words":["nop","qr","nn","opq"],"costs":[3,8,1,20]}' },
    { label: 'Repeated word', input: '{"target": "aaaa", "words": ["a"], "costs": [2]}' },
    { label: 'One letter target', input: '{"target":"a","words":["a"],"costs":[1]}' },
    { label: 'Equal costs tie', input: '{"target":"aa","words":["a","aa"],"costs":[1,1]}' },
    { label: 'Largest costs with six words', input: '{"target":"abcdefghijklmnopqrst","words":["abcdef","abcde","abcd","abc","ab","a"],"costs":[100,100,100,100,100,100]}' },
    { label: 'Long run: 20 letter target', input: '{"target":"youxluimljicywxldkzk","words":["kb","pkx","tuas","yedkh"],"costs":[12,54,26,7]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DPTable title="Cheapest cost to build each prefix" values={[step.best]} columnLabels={step.best.map((_, p) => p)}
      activeCell={step.index >= 0 && step.index < step.best.length ? { row: 0, column: step.index } : null} />
    <output aria-label="Target">{`Target ${run.input.target}, position ${step.index >= 0 && step.index < run.input.target.length ? step.index : 'end'}`}</output>
    <output aria-label="Result">{step.result === null ? step.message : `Answer: ${step.result}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ConstructStringMinimumCost() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The cheapest way to build a prefix is the cheapest way to build a shorter prefix plus one matching word. Each prefix is therefore final once every shorter prefix before it is settled.</p>
    <p>Words may be reused, so each matching word simply offers another edge from the current position.</p>
  </>} />
}
