import authoredExamples0 from '../../config/examples/collection--597.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/friendsAndRunsBatch.js';

const definition = { ...definitions[597], examples: authoredExamples0 };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default Visualizer;
