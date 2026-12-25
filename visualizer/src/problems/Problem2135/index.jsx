import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2135',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with startWords and targetWords',
  url: 'https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/',
  complexity: 'O(total length) time with a set of start masks; O(number of start words) space.',
  question: "Count the target words that can be made from some start word by adding one new letter and rearranging the letters.",
  approaches: [
    { name: "Letter bitmask and set lookup", intuition: "Store each word as a 26-bit letter mask; a target matches when removing one of its letters gives a start mask.", time: "O(n * 26 + m * 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Single letter added', input: '{"startWords":["q"],"targetWords":["qz"]}' },
    { label: 'Same length, nothing added', input: '{"startWords":["ba"],"targetWords":["ab"]}' },
    { label: 'Two starts, one target', input: '{"startWords":["ab","ac"],"targetWords":["abc"]}' },
    { label: 'Rearranged start', input: '{"startWords":["dca"],"targetWords":["abcd"]}' },
    { label: 'Mixed targets', input: '{"startWords":["ab","cd"],"targetWords":["abc","cdb","ab","xyz"]}' },
    { label: 'Full alphabet target', input: '{"startWords":["abcdefghijklmnopqrstuvwxy"],"targetWords":["abcdefghijklmnopqrstuvwxyz"]}' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => (
        <>
          <RecordStateTable label="Target words: letter removed and outcome" columns={['target', 'removing', 'result']} rows={step.rows} activeRow={step.current} />
          <p>Obtained so far: {step.count}</p>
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

export default function Problem2135Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Store each word as a 26-bit letter mask; a target matches when removing one of its letters gives a start mask."}</p>}
    />
  );
}
