import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2136',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with plantTime and growTime',
  url: 'https://leetcode.com/problems/earliest-possible-day-of-full-bloom/',
  complexity: 'O(n log n) time for sorting by growth time; O(n) space.',
  question: "Find the earliest day on which every plant has bloomed, given how long each seed takes to plant and how long it takes to grow.",
  approaches: [
    { name: "Plant the longest-growing seeds first", intuition: "Sort the seeds by growth time, largest first, and plant them in that order so growth overlaps with planting.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Long growth goes first', input: '{"plantTime":[3,1,6],"growTime":[4,2,1]}' },
    { label: 'Equal growth', input: '{"plantTime":[2,2],"growTime":[5,5]}' },
    { label: 'Single seed', input: '{"plantTime":[5],"growTime":[3]}' },
    { label: 'Equal seeds', input: '{"plantTime":[2,2,2],"growTime":[4,4,4]}' },
    { label: 'Largest times', input: '{"plantTime":[50,1],"growTime":[50,50]}' },
    { label: 'Long run: 12 seeds', input: '{"plantTime":[6,41,41,21,20,47,7,13,24,29,32,42],"growTime":[28,50,8,18,46,42,20,21,27,24,29,16]}' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="plantTime (input array)" length={run.input.plantTime.length} valueAt={i => run.input.plantTime[i]} active={step.current} roleAt={i => step.rows.some(r => r.seed === i) ? 'planted' : ''} />
          <IndexedSequence label="growTime (input array)" length={run.input.growTime.length} valueAt={i => run.input.growTime[i]} active={step.current} roleAt={i => step.rows.some(r => r.seed === i) ? 'planted' : ''} />
          <RecordStateTable label="Planting schedule (longest growth first)" columns={['seed', 'plant', 'grow', 'planted', 'blooms']} rows={step.rows} activeRow={step.rows.length - 1} />
          <p>Latest bloom so far: {step.best}</p>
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

export default function Problem2136Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Sort the seeds by growth time, largest first, and plant them in that order so growth overlaps with planting."}</p>}
    />
  );
}
