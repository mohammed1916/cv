import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import WindowView from './WindowView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2168',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Digit string, e.g. 1212',
  url: 'https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/',
  complexity: 'O(n^2) windows with a constant-size digit check each. The visualization caps the string at 12 digits.',
  question: "Count distinct substrings where every digit that appears has the same frequency.",
  approaches: [
    { name: "Enumerate substrings with a hash set", intuition: "Check the digit counts of every substring and store each qualifying one in a set to remove duplicates.", time: "O(n^2 * 10)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Alternating', input: '1212' },
    { label: 'Mixed run', input: '12321' },
    { label: 'Repeated digit', input: '1111' },
    { label: 'Single digit', input: '7' },
    { label: 'Repeated digit', input: '11' },
    { label: 'Twelve distinct digits', input: '123456789012' },
    { label: 'Long run: 12 digits', input: '738497523775' },
  ],
}

const renderVisual = ({ run, step }) => <WindowView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2168Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Substrings are extended from each start while digit counts are tracked; a set keeps only the distinct substrings that qualify.</p>}
    />
  )
}
