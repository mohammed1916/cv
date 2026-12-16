import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/261.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GraphValidTreeScene from './GraphValidTreeScene';
import storyguide from './storyGuide.json';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '261',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Graph as [n, edges] (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n + m) with path halving, effectively O((n + m) α(n)). Space is O(n) for the parent array.',
  question: 'Given n nodes labelled 0 to n − 1 and a list of undirected edges, decide whether the edges form a valid tree.',
  approaches: [
    { name: 'Edge count plus union-find', intuition: 'Check that there are n − 1 edges, then union the endpoints of each edge. An edge whose endpoints already share a root closes a cycle.', time: 'O((n + m) α(n))', space: 'O(n)' },
  ],
}

function GraphValidTreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <GraphValidTreeScene run={run} step={step} />} />
}

export default GraphValidTreeVisualizer;
