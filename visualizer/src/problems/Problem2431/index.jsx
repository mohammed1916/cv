import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import CouponTableView from './CouponTableView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Table', description: 'Start with nothing bought.' },
    { id: 'item', label: 'Fruit', description: 'Consider the next fruit.' },
    { id: 'merge', label: 'Merge', description: 'Compare full price and coupon for the target cell.' },
    { id: 'done', label: 'Result', description: 'Read the target cell.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with price, tastiness, maxAmount and maxCoupons',
  url: 'https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/',
  complexity: 'O(n * maxAmount * maxCoupons) time and O(maxAmount * maxCoupons) space with a rolling table. The visualization caps the input at 8 fruits, 3 coupons and money 24.',
  question: "Choose fruits that fit a budget and at most a given number of coupons to maximise total tastiness.",
  approaches: [
    { name: "Knapsack with coupon dimension", intuition: "Run a knapsack over money and coupons used, adding each fruit at its price or its discounted price.", time: "O(n * maxAmount * maxCoupons)", space: "O(maxAmount * maxCoupons)" },
  ],
  examples: [
    { label: 'Two coupons', input: '{"price":[10,6,8,4],"tastiness":[5,8,3,2],"maxAmount":12,"maxCoupons":2}' },
    { label: 'No coupons', input: '{"price":[7,3],"tastiness":[4,9],"maxAmount":8,"maxCoupons":0}' },
    { label: 'Single fruit', input: '{"price":[3],"tastiness":[7],"maxAmount":3,"maxCoupons":0}' },
    { label: 'Equal prices', input: '{"price":[4,4,4],"tastiness":[2,2,2],"maxAmount":8,"maxCoupons":1}' },
    { label: 'Largest limits', input: '{"price":[12,12,12,12,12,12,12,12],"tastiness":[20,0,20,0,20,0,20,0],"maxAmount":24,"maxCoupons":3}' },
    { label: 'Long run: 8 fruits', input: '{"price":[4,1,4,3,8,8,4,8],"tastiness":[0,17,8,10,20,11,12,4],"maxAmount":21,"maxCoupons":0}' },
  ],
}

const renderVisualStep = ({ run, step }) => <CouponTableView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximizeTotalTastiness() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each fruit is either skipped, bought at full price, or bought with its one allowed coupon. The table stores the best total for each pair of coupons used and money spent.</p>
  </>} />
}
