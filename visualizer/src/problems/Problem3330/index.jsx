import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Count the typed word itself.' },
    { id: 'scan', label: 'Compare neighbours', description: 'Check each adjacent pair.' },
    { id: 'count', label: 'Count repeat', description: 'Add one for each repeated adjacent letter.' },
    { id: 'done', label: 'Result', description: 'Return the total.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'word (JSON object)',
  url: 'https://leetcode.com/problems/find-the-original-typed-string-i/',
  complexity: 'O(n) time and O(1) extra space for word length n (at most 100).',
  question: "Count the possible original strings that could have been typed, given the observed text where some letters may repeat.",
  approaches: [
    { name: "Run length product", intuition: "Count the length of each run of repeated letters and multiply the choices for each run.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word": "gigaaatt"}' },
    { label: 'Example 2', input: '{"word": "quiz"}' },
    { label: 'Example 3', input: '{"word": "ooooooo"}' },
    { label: 'Single letter', input: '{"word":"a"}' },
    { label: 'Every letter once', input: '{"word":"abcdefghijklmnopqrstuvwxyz"}' },
    { label: 'Longest allowed word, one letter', input: '{"word":"zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz"}' },
    { label: 'Long run: 100 letters', input: '{"word":"cabaabcbcbbbccacaccbbbabccbacbabaabbaaacacbbbbcaabcaabccaabbabbcccccaaaacaabbbcaacbacbcbccabbabbbbca"}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
        <>
          <IndexedSequence label="Typed word" length={run.input.word.length} active={step.index}
            valueAt={i => run.input.word[i]}
            roleAt={i => (step.index === i && step.repeated ? 'repeat' : '')} />
          <output aria-label="Original count">Total so far: {step.total}</output>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function OriginalTypedStringOneVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  )
}
