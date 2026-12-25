import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/reverse-words-in-a-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import ReverseWordsScene from './ReverseWordsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '151',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sentence (letters, digits and spaces)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for n characters: each character is visited a constant number of times, and the join copies the words once. Space is O(n) for the word list and output.',
  question: 'Given a sentence, return the words in reverse order, separated by exactly one space and without leading or trailing spaces.',
  intuition: 'We skip spaces, copy each word, and repeat this until the text ends. Then we reverse the word list and join it.',
  approaches: [
    { name: 'Split, reverse, join', intuition: 'Collect the words between spaces with two pointers, reverse the list, and join it with single spaces.', time: 'O(n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <ReverseWordsScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ReverseWordsVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Splitting on spaces, reversing the word list and joining with single spaces removes the extra gaps in one pass."}</p></>} />
}
