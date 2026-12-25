import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no qualifying pair; the answer is at least 0.' },
    { id: 'check', label: 'Pair', description: 'Test a pair of indices; a non-zero AND disqualifies it.' },
    { id: 'best', label: 'Best', description: 'A qualifying pair with a larger product replaces the best so far.' },
    { id: 'done', label: 'Complete', description: 'Report the best product.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of integers from 1 to 1000000',
  url: 'https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/',
  complexity: 'O(n^2) time in this visualization. The official limit is 10^5 values, so an efficient solution uses bit DP.',
  question: "Find the largest product of two values from an array that share no set bits.",
  approaches: [
    { name: "Try every pair", intuition: "Check every pair and keep the largest product where the bitwise AND is zero.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Scrambled five values', input: '[4,1,9,2,7]' },
    { label: 'Large start, short tail', input: '[1000000,2,500]' },
    { label: 'Two values', input: '[1,1]' },
    { label: 'Equal values', input: '[6,6,6]' },
    { label: 'Largest values', input: '[1000000,1,1000000,1,1000000,1,1000000,1,1000000,1,1000000,1]' },
    { label: 'Long run: 12 values', input: '[45874,707592,725483,689420,288907,91167,188171,458617,259722,8999,271466,747497]' },
  ],
}

const renderVisual = ({ run, step }) => {
    const roleAt = i => (step.bestPair && step.bestPair.includes(i) ? 'best' : '')
    return <>
      <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={step.i} roleAt={roleAt} />
      <output aria-label="Pair">{`Pair under test: ${step.i >= 0 ? `[${step.i}, ${step.j}]` : 'none'}. Best product: ${step.best}`}</output>
    </>
  }

const renderReasoning = () => <>
    <p>Two values share no set bit exactly when their bitwise AND is zero. Only those pairs can be counted.</p>
    <p>The product of a qualifying pair is kept only if it beats the best so far, so the final value is the largest such product.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaxProductNoCommonBits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
