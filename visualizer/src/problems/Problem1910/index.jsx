import authoredExamples0 from '../../config/examples/collection--1910.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/nextSequence.js';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';

const definition = { ...definitions[1910], examples: authoredExamples0 };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default withProblemStory(Visualizer, storyGuide);
