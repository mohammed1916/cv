import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/insert-interval.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InsertIntervalScene from './InsertIntervalScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '57',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object: {"intervals": [...], "newInterval": [start, end]}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ intervals: example.intervals, newInterval: example.newInterval }) })),
  complexity: 'Time is O(n) for n existing intervals, because each one is visited once. Space is O(n) for the result.',
  question: 'Given non-overlapping intervals sorted by start, insert a new interval and merge any groups that overlap it. Return the sorted, non-overlapping result.',
  approaches: [
    { name: 'Single pass with three zones', intuition: 'Keep intervals that end before the new one, absorb those that overlap it, and once an interval starts after the new one ends, append the rest unchanged.', time: 'O(n)', space: 'O(n)' },
  ],
}

function InsertIntervalVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <InsertIntervalScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><InsertIntervalVisualizer /></StoryGuideContext.Provider>
}
