import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No subsequence has been counted yet.' },
    { id: 'middle', label: 'Middle', description: 'Fix a middle position and try the pairs on each side of it.' },
    { id: 'count', label: 'Count', description: 'The middle value is the single most frequent value, so the subsequence counts.' },
    { id: 'done', label: 'Complete', description: 'Report the number of qualifying subsequences.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of 5 to 12 positive integers up to 100 (JSON)',
  url: 'https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/',
  complexity: 'O(n^5) time in this visualization, which caps the array at 12 values. The known solution is faster.',
  question: "Sum the values of subsequences whose middle mode is unique.",
  approaches: [
    { name: "Enumerate subsequences", intuition: "Enumerate the subsequences of each size and check the unique middle mode directly.", time: "O(n^5)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six values, two repeats', input: '[3,8,3,1,8,2]' },
    { label: 'Seven distinct values', input: '[6,1,9,4,2,7,5]' },
    { label: 'Five equal values', input: '[2,2,2,2,2]' },
    { label: 'Five distinct values', input: '[1,2,3,4,5]' },
    { label: 'Largest length and values', input: '[1,100,1,100,1,100,1,100,1,100,1,100]' },
    { label: 'Long run: 12 values', input: '[10,11,81,100,35,98,91,14,51,64,18,40]' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roleAt = index => {
      if (index === step.middle) return 'middle'
      return step.picked.includes(index) ? 'picked' : ''
    }
    return <>
      <IndexedSequence label="nums" length={run.input.length} valueAt={index => run.input[index]} active={step.middle} roleAt={roleAt} />
      <output aria-label="Total">{`Qualifying subsequences so far: ${step.total}`}</output>
    </>
  }


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function UniqueMiddleMode() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A subsequence of size 5 has its middle element at position 2. That element must be the only value that appears most often among the five.</p>
    <p>The visualization fixes each middle position, then tries every pair before it and every pair after it.</p>
  </>} />
}
