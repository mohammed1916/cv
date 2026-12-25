import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'
import RunGrid from './RunGrid'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin reading digit runs from every cell.' },
    { id: 'prime', label: 'Prime', description: 'This run forms a prime above ten.' },
    { id: 'done', label: 'Result', description: 'The most frequent prime.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON matrix of digits, up to 4 by 4',
  url: 'https://leetcode.com/problems/most-frequent-prime/',
  complexity: 'O(m * n * (m + n) * sqrt(V)) time, where V is the largest number formed. The grid is at most 4 by 4 here.',
  question: "Find the most frequent prime formed by reading numbers in the grid along straight lines in any direction.",
  approaches: [
    { name: "Walk every direction and count primes", intuition: "From each cell, walk in each of the eight directions, form each number, and count the prime values.", time: "O(mn\u00b7(m+n)\u00b7\u221aV)", space: "O(answer)" },
  ],
  examples: [
    { label: 'Example 1', input: '[[2,3],[5,1]]' },
    { label: 'Example 2', input: '[[1,1,3],[7,9,2]]' },
    { label: 'Example 3', input: '[[7,3,9],[1,4,5]]' },
    { label: 'Single cell', input: '[[5]]' },
    { label: 'Equal values', input: '[[2,2],[2,2]]' },
    { label: 'Largest digits', input: '[[9,9,9,9],[9,0,0,9],[9,0,0,9],[9,9,9,9]]' },
    { label: 'Long run: 4 by 4 grid', input: '[[3,4,3,8],[5,2,5,4],[5,4,3,8],[9,6,9,2]]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <RunGrid matrix={run.input} step={step} />
    <output aria-label="Current run">{step.cell ? `from (${step.cell[0]}, ${step.cell[1]}) going (${step.dir[0]}, ${step.dir[1]}): ${step.num}` : 'no run yet'}</output>
    <output aria-label="Best prime">{`best so far: ${step.best ?? '-'}, count ${step.bestCount}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MostFrequentPrime() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every straight run of digits from each cell counts as one number. Runs are formed in all eight directions, and only primes above ten are kept.</p>
    <p>The answer is the prime seen most often; on a tie the larger prime wins.</p>
  </>} />
}
