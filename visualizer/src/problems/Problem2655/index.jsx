import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import UncoveredRangesView from "./UncoveredRangesView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "2655",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with n and ranges (e.g. {"n":12,"ranges":[[3,5],[1,2],[8,8]]})',
  url: "https://leetcode.com/problems/find-maximal-uncovered-ranges/",
  complexity: "O(k log k) time for k covered ranges, dominated by the sort; the sweep itself is O(k). O(k) extra space for the sorted copy and the gap list. The visualization caps n at 30 and ranges at 12 pairs. Ranges are read as inclusive on both ends, and a gap that touches or overlaps another covered range is not reported.",
  question: "Given a range of positive integers and a list of covered intervals, return the maximal uncovered ranges.",
  approaches: [
    { name: "Sort and sweep", intuition: "Sort the covered intervals by start, and emit the gaps between the covered region and the range.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: "Gap before, between and after", input: '{"n":12,"ranges":[[3,5],[1,2],[8,8]]}' },
    { label: "Fully covered", input: '{"n":6,"ranges":[[0,5]]}' },
    { label: "Overlapping ranges", input: '{"n":8,"ranges":[[4,4],[1,6],[7,7]]}' },
    { label: "Nothing covered", input: '{"n":5,"ranges":[]}' },
    { label: 'Single cell, uncovered', input: '{"n":1,"ranges":[]}' },
    { label: 'Single cell, covered', input: '{"n":1,"ranges":[[0,0]]}' },
    { label: 'Long run: 30 cells, 12 ranges', input: '{"n":30,"ranges":[[16,25],[5,20],[23,23],[21,28],[17,22],[5,25],[23,26],[21,26],[12,21],[22,25],[22,25],[20,21]]}' },
  ],
};

const renderVisual = ({ run, step }) => <UncoveredRangesView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FindMaximalUncoveredRanges() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <p>
          {step.message} The cursor only moves forward, so overlapping and adjacent covered ranges merge without a separate step.
        </p>
      )}
    />
  );
}
