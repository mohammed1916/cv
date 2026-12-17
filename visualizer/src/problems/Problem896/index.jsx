import authoredExamples0 from '../../config/examples/sequence--896.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/sequenceStories/definitions';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';

const definition = { ...definitions[896], examples: authoredExamples0, url: 'https://leetcode.com/problems/monotonic-array/' };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default withProblemStory(Visualizer, storyGuide);
