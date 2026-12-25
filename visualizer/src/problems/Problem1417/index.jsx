import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON string of lowercase letters and digits (e.g. "a1b2c3")',
  url: 'https://leetcode.com/problems/reformat-the-string/',
  complexity: 'O(n) time and O(n) space, where n is the string length.',
  question: 'Rearrange a string so letters and digits alternate, if possible.',
  approaches: [
    { name: 'Split and interleave', intuition: 'Separate letters and digits, then merge them one by one.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mixed run', input: '"k4m9t2"' },
    { label: 'Digits lead', input: '"31x"' },
    { label: 'Impossible', input: '"qwe5"' },
    { label: 'Single letter', input: '"m"' },
    { label: 'Two letters, one digit', input: '"zz9"' },
    { label: 'Long run: 40 characters', input: '"p0q1r2s3t4u5v6w7x8y9p0q1r2s3t4u5v6w7x8y9"' },
  ],
}

function ReformatScene({ run, step }) {
  const { input } = run
  const snap = step.snapshot
  return <>
    <IndexedSequence label="Input characters" length={input.length} valueAt={i => input[i]} active={snap.current}
      roleAt={i => (/\d/.test(input[i]) ? 'digit' : 'letter')} />
    <IndexedSequence label="Output so far" length={snap.output.length} valueAt={i => snap.output[i]} active={snap.output.length - 1} />
    <p>Letter group: {snap.letters.length} · digit group: {snap.digits.length}</p>
  </>
}

const renderVisual = ({ run, step }) => <ReformatScene run={run} step={step} />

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

export default function Reformat() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      renderOverview={() => <OverviewVisual />}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{phases.find(p => p.id === step.phase)?.description}</p>
        <p>Letters and digits are kept in two groups, and the output takes one from each group in turn. If the group sizes differ by more than one, no alternating order exists.</p>
      </>}
    />
  )
}
