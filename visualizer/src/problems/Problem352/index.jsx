import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SummaryRangesScene from './SummaryRangesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '352',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Values added in order (JSON array of integers 0 to 10000)',
  examples: [
    { label: 'Sample', input: '[1,3,7,2,6]' },
    { label: 'Bridge two ranges', input: '[1,3,7,2]' },
    { label: 'Duplicates', input: '[6,6,0,10000,1]' },
    { label: 'Consecutive run', input: '[1,2,3,4,5]' },
  ],
  complexity: 'Each addition searches the sorted ranges. The visual keeps at most 40 values; the solver has no such limit.',
  question: 'Add numbers one at a time and report the seen values as a sorted list of disjoint ranges.',
  approaches: [
    { name: 'Sorted disjoint ranges', intuition: 'Keep ranges sorted. A new value joins, extends, or bridges its neighbours, or starts a new range.', time: 'O(n) per addition', space: 'O(n)' },
  ],
}

function DataStreamIntervals() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SummaryRangesScene run={run} step={step} />} />
}

export default withProblemStory(DataStreamIntervals, storyGuide);
