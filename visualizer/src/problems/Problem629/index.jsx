import authoredExamples0 from '../../config/examples/collection--629.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/intervalAndBudgetBatch.js';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';
import { parseInput, buildTrace, phases, code, python } from './algorithm';

const base = definitions[629];
const definition = { ...base, examples: authoredExamples0, parse: parseInput, build: buildTrace, phases, code, python, pythonStages: undefined };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default withProblemStory(Visualizer, storyGuide);
