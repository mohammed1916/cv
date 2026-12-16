import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  question: "Apply each item's discount, where the discount is the next price that is equal or lower.",
  intuition: 'Each price waits on a stack until a later price is equal or lower; that later price is its discount. The waiting prices stay in increasing order, so one pass finds every discount.',
  approaches: [
    { name: "Monotonic stack", intuition: "Keep indices with pending prices; when a lower or equal price arrives, it is the discount for those indices.", time: "O(n)", space: "O(n)" },
  ],
  number: '1475', phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Prices as a JSON array',
  url: 'https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/',
  complexity: 'O(n) time: each index is pushed and popped once, and O(n) extra space for the stack.',
  examples: [
    { label: 'Mixed prices', input: '[7,3,5,1,6,4]' },
    { label: 'Equal prices', input: '[6,6,6]' },
    { label: 'Rising prices', input: '[1,2,3,4]' },
    { label: 'Single price', input: '[5]' },
    { label: 'Repeated prices', input: '[2,2,5,5,2]' },
    { label: 'Long run: 40 prices', input: '[34,423,996,127,735,793,590,63,787,681,83,576,789,111,81,777,36,750,163,752,226,425,760,174,764,262,952,532,596,689,960,601,974,468,259,933,484,803,801,105]' },
  ],
}

export default function DiscountStackVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => {
      const s = step.snapshot
      return <>
        <IndexedSequence label="Prices, with the running result" length={run.input.length}
          valueAt={i => `${s.prices[i]} → ${s.result[i]}`} active={s.current ?? -1}
          roleAt={i => (s.stack.includes(i) ? 'waiting' : '')} />
        <StackLane title="Waiting positions (stack, top last)" items={s.stack.map(i => `${i}: ${s.prices[i]}`)} />
      </>
    }}
    renderReasoning={({ step }) => <>
      <p><strong>Monotonic stack:</strong> prices wait in increasing order; a later price that is no bigger pays out to every waiting price above it.</p>
      <p>{step.message}</p>
    </>} />
}
