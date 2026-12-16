import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/highest-answer-rate.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AnswerRateScene from './AnswerRateScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '578',
  intuition: 'We do this step for each question and repeat it until every rate is known, then keep the best one and stop.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with "questions" (id, submissions) and "answers" (question_id, is_accepted)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ questions: example.questions, answers: example.answers }) })),
  complexity: 'Procedural emulation: one pass to filter answers, one pass to count, then one pass to compare rates. Time is O(q + a) for q questions and a answers, and space is O(q).',
  question: 'Given questions with submission counts and accepted answer rows, return the id of the question with the highest answer rate.',
  approaches: [
    { name: 'Filter, join, count, and rank', intuition: 'Keep accepted answers, count them per question, divide by submissions, then take the best rate with ties going to the smaller id.', time: 'O(q + a)', space: 'O(q)' },
  ],
}

function AnswerRateVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <AnswerRateScene run={run} step={step} />} />
}

export default withProblemStory(AnswerRateVisualizer, storyGuide);
