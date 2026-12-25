import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2138',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with s, k and fill',
  url: 'https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/',
  complexity: 'O(n) time and O(n) space for the output groups.',
  question: "Split a string into consecutive groups of length k, padding the last group with a fill character.",
  approaches: [
    { name: "Slice by step", intuition: "Cut the string every k characters and pad the final piece.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Last group padded', input: '{"s":"abcdexy","k":3,"fill":"x"}' },
    { label: 'Exact fit', input: '{"s":"abcdef","k":3,"fill":"x"}' },
    { label: 'Group size one', input: '{"s":"hello","k":1,"fill":"z"}' },
    { label: 'Group wider than the string', input: '{"s":"m","k":4,"fill":"q"}' },
    { label: 'Repeated letters', input: '{"s":"bbbbb","k":2,"fill":"c"}' },
    { label: 'Longest input, padded tail', input: '{"s":"jqzkwvtmrbyhpxaelnsgdocufiqjzkwvtmrbyhpx","k":7,"fill":"x"}' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="String (l to r is the group being cut)" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.l >= 0 ? step.l : -1} roleAt={i => (step.l >= 0 && i >= step.l && i <= step.r ? 'group' : '')} />
          <RecordStateTable label="Groups so far" columns={['group', 'text']} rows={step.groups.map((text, group) => ({ group, text }))} />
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

export default function Problem2138Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Cut the string every k characters and pad the final piece."}</p>}
    />
  );
}
