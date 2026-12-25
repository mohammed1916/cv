import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2111',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with arr and k',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/',
  complexity: 'O(n log(n / k)) time overall, since each class is handled with binary search over its tails; O(n) space.',
  question: "Change the fewest array values so that every element is no larger than the element k positions after it.",
  approaches: [
    { name: "Split by residue and longest non-decreasing subsequence", intuition: "Each residue class mod k must be non-decreasing; keep the longest non-decreasing run inside each class and change the rest.", time: "O(n log n)", space: "O(n)" },
  ],
  // Authored teaching inputs only; none is copied from a problem statement.
  examples: [
    { label: 'Single value', input: JSON.stringify({ arr: edgeExamples.single.arr, k: edgeExamples.single.k }) },
    { label: 'k equals the length', input: JSON.stringify({ arr: edgeExamples.lengthEqualsK.arr, k: edgeExamples.lengthEqualsK.k }) },
    { label: 'Already valid', input: JSON.stringify({ arr: edgeExamples.sorted.arr, k: edgeExamples.sorted.k }) },
    { label: 'Equal values', input: JSON.stringify({ arr: edgeExamples.equal.arr, k: edgeExamples.equal.k }) },
    { label: 'Descending with k = 1', input: JSON.stringify({ arr: edgeExamples.descending.arr, k: edgeExamples.descending.k }) },
    { label: 'Two classes', input: JSON.stringify({ arr: edgeExamples.twoClasses.arr, k: edgeExamples.twoClasses.k }) },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label={`Array (class ${step.group >= 0 ? step.group : '–'} highlighted)`} length={run.input.arr.length} valueAt={i => run.input.arr[i]} active={-1} roleAt={i => step.marks[i] ?? ''} />
          <IndexedSequence label="Tails of the kept values in this class" length={step.tails.length} valueAt={i => step.tails[i]} active={step.mid ?? -1} roleAt={i => (i === step.lo ? 'lo' : i === step.hi ? 'hi' : '')} />
          <p>Changes so far: {step.operations}</p>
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

export default function Problem2111Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Each residue class mod k must be non-decreasing; keep the longest non-decreasing run inside each class and change the rest."}</p>}
    />
  );
}
