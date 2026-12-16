import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--207.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CourseScheduleScene from './CourseScheduleScene';
import storyguide from './storyGuide.json';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '207',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'numCourses on line 1, [course, prerequisite] pairs as JSON on line 2 (visual limit 12 courses)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.numCourses}\n${JSON.stringify(example.prerequisites)}` })),
  complexity: 'Time is O(V + E) for V courses and E prerequisite pairs: each course and each edge is visited once. Space is O(V + E) for the graph and the recursion state.',
  question: 'Given a number of courses and prerequisite pairs [a, b] meaning b must be taken before a, decide whether every course can be taken.',
  approaches: [
    { name: 'DFS with three states', intuition: 'Mark courses unvisited, in progress, or finished. Reaching an in-progress course means a cycle.', time: 'O(V + E)', space: 'O(V + E)' },
    { name: 'Kahn topological sort', intuition: 'Repeatedly take courses with no unfinished prerequisites. If some course is never taken, a cycle blocks it.', time: 'O(V + E)', space: 'O(V + E)' },
  ],
}

function CourseScheduleVisualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <CourseScheduleScene run={run} step={step} />}
  />
}

export default CourseScheduleVisualizer;
