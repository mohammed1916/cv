import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import EqualStartGridView from './EqualStartGridView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1794',
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and t (lowercase strings)',
  url: 'https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/',
  complexity: 'O(n * m) time and O(1) extra space for strings of lengths n and m, because every start pair is checked once. A single matching letter is enough to witness a pair. The visualization caps each string at 10 letters.',
  question: "Count pairs of substrings with equal contents and the smallest possible length difference.",
  approaches: [
    { name: "Compare every start pair", intuition: "Check every pair of start positions and extend while the characters match.", time: "O(n * m)", space: "O(1)" },
  ],
  examples: [
    { label: 'Diagonal gap', input: '{"s":"abcd","t":"bcde"}' },
    { label: 'Reversed', input: '{"s":"ab","t":"ba"}' },
  { label: 'Single letters', input: "{\"s\":\"a\",\"t\":\"a\"}" },
  { label: 'Equal strings', input: "{\"s\":\"aaa\",\"t\":\"aaa\"}" },
  { label: 'Ten letters, reversed', input: "{\"s\":\"abcdefghij\",\"t\":\"jihgfedcba\"}" },
  { label: 'Long run: 10 letters', input: "{\"s\":\"uyixcfqayz\",\"t\":\"wgszfntbmu\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <EqualStartGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountEqualSubstringPairsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>The smallest gap is found in the same pass that counts ties: a smaller gap resets the count to one, and an equal gap adds to it.</p>
        </>
      )}
    />
  )
}
