import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2124',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'String of a and b letters',
  url: 'https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Check that every letter 'a' in a string appears before every letter 'b'.",
  approaches: [
    { name: "Single left-to-right scan", intuition: "Once a 'b' has been seen, any later 'a' breaks the order, so stop at the first such violation.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Ordered', input: 'aaabbb' },
    { label: 'Out of order', input: 'abab' },
    { label: 'Only b', input: 'bb' }, { label: "Single letter", input: "a" }, { label: "Reversed pair", input: "ba" }, { label: "Largest input", input: "abababababababababababababababababababababababababababababababababababababababababababababababababab" }, { label: "Long run: 100 letters", input: "bbaaabaabbbaabbaabababaabbabaabbbbabaaabaaaabbbabbababaabaabbbbabababaaaaaaabbbabbbababbaaabbbaaaaba" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label={`Letters of ${run.input.s}`} length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.i} roleAt={i => step.marks[i] ?? (step.seenB && i < step.i ? 'after first b' : '')} />
          <p>{step.seenB ? 'A b has been seen; a later a would fail.' : 'No b seen yet.'}</p>
        </>
      )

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

export default function Problem2124Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Once a 'b' has been seen, any later 'a' breaks the order, so stop at the first such violation."}</p>}
    />
  );
}
