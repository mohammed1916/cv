import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-window-substring.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MinimumWindowSubstringScene from './MinimumWindowSubstringScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '76',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON {"s": "...", "t": "..."} (letters only)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s, t: example.t }) })),
  complexity: 'Time is O(|s| + |t|): each index enters and leaves the window at most once. Space is O(|s| + |t|) for the counts and window bookkeeping.',
  question: 'Given strings s and t, return the shortest contiguous part of s that contains every character of t with at least the same multiplicity. Return an empty string if no such part exists.',
  approaches: [
    { name: 'Check every substring', intuition: 'Test each start and end pair against the character requirements. Simple to reason about, but quadratic or worse.', time: 'O(n^2 * m)', space: 'O(m)' },
    { name: 'Sliding window with counts', intuition: 'Expand right until all requirements are met, then shrink left while they still hold, recording the shortest valid window.', time: 'O(n + m)', space: 'O(m)' },
  ],
}

function MinimumWindowSubstringVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <MinimumWindowSubstringScene run={run} step={step} />} />
}

export default withProblemStory(MinimumWindowSubstringVisualizer, storyGuide);
