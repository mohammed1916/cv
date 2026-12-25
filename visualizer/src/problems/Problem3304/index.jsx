import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the single letter a.' },
    { id: 'check', label: 'Check length', description: 'Compare the current length with k.' },
    { id: 'shift', label: 'Shift', description: 'Build the shifted copy.' },
    { id: 'append', label: 'Append', description: 'Append the copy to the word.' },
    { id: 'done', label: 'Result', description: 'Read the k-th character.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'k (JSON object)',
  url: 'https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/',
  complexity: 'O(k) time and O(k) space for the built prefix. The visualization caps k at 500.',
  question: "Find the k-th character of a string that grows by repeatedly appending the next letter of each character's shift.",
  approaches: [
    { name: "Build the string until length k", intuition: "Repeatedly append the shifted copy of the current string until its length reaches k, then read the character.", time: "O(k)", space: "O(k)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"k": 7}' },
    { label: 'Example 2', input: '{"k": 12}' },
    { label: 'Smallest k', input: '{"k":1}' },
    { label: 'Largest allowed k', input: '{"k":500}' },
    { label: 'Long run: k = 377', input: '{"k":377}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
        <>
          <IndexedSequence label="Built word" length={step.word.length} active={step.active}
            valueAt={i => step.word[i]}
            roleAt={i => (step.phase === 'append' && i >= step.word.length - (step.word.length / 2) ? 'appended' : '')} />
          <output aria-label="Current k-th character">{step.phase === 'done' ? `Answer: ${step.result}` : `Length ${step.length} of k = ${run.input.k}`}</output>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KthCharacterGameOneVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  )
}
