import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import LetterBarsView from './LetterBarsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2186',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with s and t, e.g. {"s":"leetcode","t":"coats"}',
  url: 'https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/',
  complexity: 'O(n + m) time to count and O(26) to compare. The visualization caps each string at 16 letters.',
  question: "Find the fewest letter additions to either string that make the two strings anagrams of each other.",
  approaches: [
    { name: "Letter count differences", intuition: "Count the letters in each string; the answer is the total absolute difference in each letter's count.", time: "O(n + m)", space: "O(26)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"s":"leetcode","t":"coats"}' },
    { label: 'Anagrams', input: '{"s":"night","t":"thing"}' },
    { label: 'Disjoint', input: '{"s":"a","t":"b"}' },
    { label: 'Identical single letters', input: '{"s":"a","t":"a"}' },
    { label: 'Equal counts, different letters', input: '{"s":"aab","t":"abb"}' },
    { label: 'Longest strings', input: '{"s":"abcdefghijklmnop","t":"zyxwvutsrqponmlk"}' },
    { label: 'Long run: 16 letters', input: '{"s":"qfzzncjqsnrtikja","t":"scamgmmkmupfzqhx"}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <LetterBarsView run={run} step={step} />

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

export default function Problem2186Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
