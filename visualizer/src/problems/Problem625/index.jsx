import authoredExamples0 from '../../config/examples/collection--625.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/bitsAndTextBatch.js';
import withProblemStory from '../../components/shared/withProblemStory';
import { parseInput, buildTrace, phases, code, python } from './algorithm';
import storyGuide from './storyGuide.json';

const definition = { ...definitions[625], examples: authoredExamples0, parse: parseInput, build: buildTrace, phases, code, python };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default withProblemStory(Visualizer, storyGuide);
