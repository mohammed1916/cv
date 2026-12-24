import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/course-schedule-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem210Scene from './Problem210Scene';
import storyguide from './storyGuide.json';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '210',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'numCourses, [[course, pre], ...] (at most 14 courses)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.n}, ${JSON.stringify(example.p)}` })),
  complexity: 'Time is O(V + E): every course is queued at most once and every prerequisite edge is relaxed once. Space is O(V + E) for the graph and queue.',
  question: 'Given a number of courses and prerequisite pairs [course, pre], return one order that takes every course after its prerequisites, or [] if no such order exists.',
  approaches: [
    { name: "Kahn's topological sort", intuition: 'Start with courses that have no prerequisites, take one, and reduce the unfinished-prerequisite count of its dependents; a dependent that reaches zero becomes ready.', time: 'O(V + E)', space: 'O(V + E)' },
  ],
}

function Problem210Visualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <Problem210Scene run={run} step={step} />}
    renderReasoning={() => <p><strong>Kahn's method:</strong> count unfinished prerequisites, take ready courses from a queue, and release their dependents. If fewer courses are taken than exist, a cycle blocks the rest.</p>} />
}

export default Problem210Visualizer;
