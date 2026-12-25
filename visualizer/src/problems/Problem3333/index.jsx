import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import RecurrenceGrid from '../../components/shared/RecurrenceGrid'
import { code, python, parseInput, buildTrace } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'One way reaches total length 0.' },
    { id: 'run', label: 'Process runs', description: 'Extend the lengths using each run of equal letters.' },
    { id: 'row', label: 'Next row', description: 'Commit the new row of counts.' },
    { id: 'finish', label: 'Too short', description: 'Sum the counts below k.' },
    { id: 'done', label: 'Result', description: 'Subtract from the total product.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'word and k (JSON object)',
  url: 'https://leetcode.com/problems/find-the-original-typed-string-ii/',
  complexity: 'O(n * k) time and O(k) space for n runs, using prefix sums over lengths below k. The visualization caps word length at 40 and k at 40.',
  question: "Count the possible original strings after repeated letters, with a limit on the length of the typed text.",
  approaches: [
    { name: "Prefix sums over lengths", intuition: "Use prefix sums over the run lengths that stay below the limit, so each run is counted in constant time.", time: "O(n * k)", space: "O(k)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word": "mmnnnoop", "k": 6}' },
    { label: 'Example 2', input: '{"word": "mmnnnoop", "k": 8}' },
    { label: 'Example 3', input: '{"word": "abbbcc", "k": 2}' },
    { label: 'Single letter', input: '{"word":"a","k":1}' },
    { label: 'Repeated letter', input: '{"word":"aaaa","k":4}' },
    { label: 'Longest word, k = 40', input: '{"word":"abcdefghijklmnopqrstuvwxyzabcdefghijklmn","k":40}' },
    { label: 'Long run: 40 letters', input: '{"word":"ccaabcabcbbaaabcbbabacabbbaccbcbbbbbbabb","k":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
        const rowLabels = ['start', ...step.runs.map(r => `${r.letter} x${r.length}`)];
        const columnLabels = Array.from({ length: step.k }, (_, s) => String(s));
        return (
          <>
            <p>Total originals before the cut: {step.total} · k = {run.input.k}</p>
            <RecurrenceGrid label="Ways to reach each total length" rowLabels={rowLabels} columnLabels={columnLabels}
              row={step.run} column={step.sum}
              valueAt={(r, c) => step.table[r]?.[c] ?? ''}
              roleAt={(r, c) => (r === step.run && c === step.sum ? 'current' : '')} />
            <output aria-label="Answer">{step.phase === 'done' ? `Answer: ${step.result}` : `Too short: ${step.short ?? '...'}`}</output>
          </>
        );
      }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function OriginalTypedStringTwoVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  )
}
