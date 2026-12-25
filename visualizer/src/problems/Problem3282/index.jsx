import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the first value as the largest so far.' },
    { id: 'step', label: 'Step', description: 'Each position pays the largest value seen up to it.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of 2 to 30 integers from 1 to 50, for example [1,3,1,5]',
  url: 'https://leetcode.com/problems/reach-end-of-array-with-max-score/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the array at 30 numbers.',
  question: "Start at the first index of an array and reach the last index, where each jump adds the value at the new index to the score.",
  approaches: [
    { name: "Track the running maximum", intuition: "The best path to each index picks the biggest value seen so far, so one pass with a running maximum is enough.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Repeated eights', input: '[8,3,8,5,1,8]' },
    { label: 'Seven distinct values', input: '[17,3,9,30,2,11,6]' },
    { label: 'Two equal values', input: '[1,1]' },
    { label: 'Extremes', input: '[50,1]' },
    { label: 'Equal values in a row', input: '[7,7,7,7,7,7]' },
    { label: 'Long run: 30 generated values', input: '[8,19,38,27,24,37,32,1,40,29,24,49,42,1,48,37,20,23,16,33,30,15,16,13,42,31,20,31,24,27]' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.length} valueAt={index => run.input[index]} active={step.index}
      roleAt={index => (index === step.bestIndex ? 'largest so far' : '')} />
    <output aria-label="Score">{`Largest so far: ${step.best}. Score so far: ${step.total}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MaxScoreToEnd() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>A jump from i to j earns (j - i) times the value at i, so every position between two landmarks pays the value of the earlier landmark.</p>
    <p>The best choice is to pay the largest value seen so far at every position, which is a running maximum.</p>
  </>} />
}
