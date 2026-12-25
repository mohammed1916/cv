import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import LetterView from './LetterView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2182',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with s and limit, e.g. {"s":"aabb","limit":2}',
  url: 'https://leetcode.com/problems/construct-string-with-repeat-limit/',
  complexity: 'O(n + 26) time and O(26) extra space for the letter counts. The visualization caps s at 24 letters and limit at 6.',
  question: "Build the lexicographically largest string in which no letter appears more than a given limit times in a row.",
  approaches: [
    { name: "Greedy with a fallback letter", intuition: "Write the largest letter up to the limit; if more of it remain, write one of the next smaller letter before continuing.", time: "O(n + 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two letters, limit two', input: '{"s":"aabb","limit":2}' },
    { label: 'Separator needed', input: '{"s":"eeeca","limit":2}' },
    { label: 'All distinct, limit one', input: '{"s":"zya","limit":1}' },
    { label: 'Single letter', input: '{"s":"zz","limit":2}' },
    { label: 'Limit one, separator missing', input: '{"s":"aaa","limit":1}' },
    { label: 'Largest string, limit six', input: '{"s":"zzzzyyyyxxxxwwwwvvvvuuuu","limit":6}' },
  ],
}

const renderVisual = ({ run, step }) => <LetterView run={run} step={step} />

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

export default function Problem2182Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} The largest remaining letter is used up to its limit, then a smaller letter separates the copies so no run breaks the rule.</p>}
    />
  )
}
