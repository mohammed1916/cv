import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import VideoPlatformScene from './VideoPlatformScene'
import { parseInput, buildTrace, code, python, phases } from './algorithm'

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with ops: [\'upload\', text], [\'remove\', id], [\'watch\', id, start, end], [\'like\'|\'dislike\', id], [\'getLikesAndDislikes\', id], [\'getViews\', id]',
  url: 'https://leetcode.com/problems/design-video-sharing-platform/',
  complexity: 'Each operation is a map lookup. The free list is kept sorted for display; a heap gives the same smallest-first order in O(log n). The visualization caps operations at 30 and content at 12 letters; official bounds are not verified in this build.',
  question: 'Design a video platform that hands out the smallest free id on upload, frees ids on removal, and answers watch, reaction and count queries.',
  intuition: 'Keep released ids in order so the smallest one is always next, and store each video\'s content and counters in a map keyed by id.',
  approaches: [
    { name: 'Sorted free list and a video map', intuition: 'Released ids wait in ascending order; fresh ids come from a counter; each video keeps its counters.', time: 'O(log n) per upload or remove with a heap', space: 'O(n)' },
  ],
  examples: [
    { label: 'Reuse the smallest id', input: '{"ops":[["upload","abcdef"],["upload","xyz"],["remove",0],["upload","pq"],["watch",2,1,3]]}' },
    { label: 'Reactions and counts', input: '{"ops":[["upload","hello"],["like",0],["like",0],["dislike",0],["watch",0,0,4],["getLikesAndDislikes",0],["getViews",0]]}' },
    { label: 'Missing videos', input: '{"ops":[["getViews",5],["getLikesAndDislikes",5],["watch",5,0,2],["remove",5]]}' },
  ],
}

export default function DesignVideoSharingPlatform() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <VideoPlatformScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Freed ids are kept in order so the next upload takes the smallest one. Missing videos return the sentinel values instead of changing anything.</p>
  </>} />
}
