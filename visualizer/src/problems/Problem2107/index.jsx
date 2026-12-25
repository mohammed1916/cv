import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2107',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with candies (flavour numbers) and k',
  url: 'https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/',
  complexity: 'O(n) time with a sliding window and a count per flavour; O(number of flavours) space.',
  question: "Find how many flavours remain after Alice gives away one block of k consecutive candies, choosing the block that leaves the most flavours.",
  approaches: [
    { name: "Sliding window of flavour counts", intuition: "Keep a count of each flavour outside the window and track how many flavours still have a positive count as the window slides.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Give away a middle block', input: '{"candies":[1,2,2,3,1],"k":2}' },
    { label: 'Repeats on both sides', input: '{"candies":[4,4,5,4,4],"k":2}' },
    { label: 'Give everything but one', input: '{"candies":[1,2,3,1],"k":3}' }, { label: "Single candy", input: "{\"candies\":[5],\"k\":1}" }, { label: "Equal flavours", input: "{\"candies\":[2,2,2,2],\"k\":2}" }, { label: "Whole box", input: "{\"candies\":[1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9,1,2,3],\"k\":30}" }, { label: "Long run: 30 candies", input: "{\"candies\":[3,4,1,2,2,3,8,8,8,1,5,7,3,3,3,4,5,1,2,1,9,4,4,6,6,6,5,8,4,8],\"k\":15}" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Candies (given block shows as given)" length={run.input.candies.length} valueAt={i => run.input.candies[i]} active={step.r} roleAt={i => (i === step.l ? 'l' : i === step.r ? 'r' : (step.marks[i] ?? ''))} />
          <RecordStateTable label="Candies Alice keeps, by flavour" columns={['flavour', 'kept']} rows={Object.entries(step.remaining).map(([flavour, kept]) => ({ flavour, kept }))} />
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

export default function Problem2107Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Keep a count of each flavour outside the window and track how many flavours still have a positive count as the window slides."}</p>}
    />
  );
}
