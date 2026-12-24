import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Set the xor limit for the upper bound.' },
    { id: 'count', label: 'Upper bound', description: 'Count pairs whose xor is below high + 1.' },
    { id: 'subtract', label: 'Lower bound', description: 'Count pairs whose xor is below low and subtract.' },
    { id: 'done', label: 'Complete', description: 'Report the pairs in the range.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums, low and high, for example {"nums":[1,4,2,7],"low":2,"high":6}',
  url: 'https://leetcode.com/problems/count-pairs-with-xor-in-a-range/',
  complexity: 'O(n * B) time and O(n * B) space for B = 7 bits. The visualization caps nums at 12 values.',
  question: "Count pairs whose bitwise xor lies between two limits.",
  approaches: [
    { name: "Bitwise trie count", intuition: "Insert each value into a binary trie and count earlier values whose xor stays below the limit.", time: "O(n * B)", space: "O(n * B)" },
  ],
  examples: [
    { label: 'Pairs in a window', input: '{"nums":[12,7,30,4,18],"low":5,"high":20}' },
    { label: 'Wide window with repeats', input: '{"nums":[25,1,40,8,8,15],"low":9,"high":30}' },
  { label: 'Single number, exact bounds', input: "{\"nums\":[10],\"low\":10,\"high\":10}" },
  { label: 'Equal values in range', input: "{\"nums\":[4,4,4],\"low\":3,\"high\":5}" },
  { label: 'Widest range', input: "{\"nums\":[1,50,1,50,1,50,1,50,1,50,1,50],\"low\":1,\"high\":60}" },
  { label: 'Long run: 12 numbers', input: "{\"nums\":[26,15,1,19,11,32,10,15,13,49,37,6],\"low\":10,\"high\":40}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} />
    <output aria-label="Pairs counted">{`Pairs with xor below ${step.limit}: ${step.pairs} (${step.label} pass)`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountPairsXorRange() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Counting pairs below a limit is easy once the earlier values sit in a trie: at each bit where the limit has a 1, every earlier value that matches the bit so far with a 0 xor is already smaller.</p>
    <p>Pairs with xor in [low, high] are those below high + 1 minus those below low.</p>
  </>} />
}
