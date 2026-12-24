import authoredExamples0 from '../../config/examples/collection--920.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/countingRecurrencesBatch.js';

const definition = { ...definitions[920], examples: authoredExamples0 };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default Visualizer;
