import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/missing-ranges.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MissingRangesScene from './MissingRangesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '163',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object {"nums": [...], "lower": n, "upper": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, lower: example.lower, upper: example.upper }),
  })),
  intuition: 'We read each number in order and repeat until the list ends or a number passes upper.',
  complexity: 'Time is O(n) for n sorted numbers, plus the output size. Space is O(output) for the ranges.',
  question: 'Given a sorted list of distinct integers and a range [lower, upper], list the integers in the range that are absent from the list, grouped into maximal consecutive ranges.',
  approaches: [
    { name: 'Single pass with a running prev', intuition: 'Keep the last covered value. Each jump larger than one between prev and the next number is a missing range, and the tail after the last number is checked once more.', time: 'O(n)', space: 'O(output)' },
  ],
}

function MissingRangesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MissingRangesScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><MissingRangesVisualizer /></StoryGuideContext.Provider>
}
