import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import WindowTilesView from './WindowTilesView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '3329',
  phases: [
    { id: 'start', label: 'Setup', description: 'Measure the string and its substrings.' },
    { id: 'add', label: 'Add', description: 'Extend the window to the right.' },
    { id: 'shrink', label: 'Shrink', description: 'Drop letters on the left until the new letter is below k.' },
    { id: 'count', label: 'Count', description: 'Count the substrings ending here that stay below k.' },
    { id: 'done', label: 'Result', description: 'Subtract the bad substrings from the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters) and k',
  url: 'https://leetcode.com/problems/count-substrings-with-k-frequency-characters-ii/',
  complexity: 'O(n) time with a sliding window over counts of 26 letters, O(1) extra space. The visualization caps s at 20 characters and k at 10; the rule used is that a substring counts when some letter occurs at least k times.',
  question: "Count substrings that contain some letter at least k times, for longer strings.",
  approaches: [
    { name: "Sliding window over letter counts", intuition: "Use a window that tracks letter counts, and count valid starts for each end in one pass.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed letters', input: '{"s":"abacbab","k":2}' },
    { label: 'Long run', input: '{"s":"aaabb","k":3}' },
    { label: 'Single letter', input: '{"s":"a","k":1}' },
    { label: 'Longest allowed string, one letter', input: '{"s":"aaaaaaaaaaaaaaaaaaaa","k":10}' },
    { label: 'All letters distinct', input: '{"s":"abcdefghijklmnopqrst","k":2}' },
    { label: 'Long run: 20 letters', input: '{"s":"cabbaccabcabbaacaacb","k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <WindowTilesView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountKFrequencySubstrings() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => (
        <>
          <p>Count the bad substrings instead, where every letter stays below k. The window never contains a letter at k or more, so each right end adds exactly its window size.</p>
          <p>{step.done ? `Good substrings = total minus bad = ${step.result}.` : 'The bad count grows as the window widens; the answer is the total minus it.'}</p>
        </>
      )}
    />
  )
}
