// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. Written for this visualizer, not copied from any statement.
export const edgeExamples = {
  boundary: [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5]],
  twoCommon: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4]],
  nonFriendCommon: [[1, 2], [1, 3], [1, 4], [2, 6], [3, 6], [4, 6]],
  lonePair: [[1, 2]],
  cliqueFour: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]],
  cliqueFive: [[3, 5], [1, 4], [2, 5], [1, 2], [4, 5], [2, 3], [3, 4], [1, 5], [2, 4], [1, 3]],
}

// Which authored input each edge scene shows. The empty case is rejected by the parser, so it has no input.
export const edgeSceneExample = {
  'edge-boundary': 'boundary',
  'edge-two-common': 'twoCommon',
  'edge-non-friend': 'nonFriendCommon',
  'edge-lone-pair': 'lonePair',
  'edge-clique-four': 'cliqueFour',
  'edge-clique-five': 'cliqueFive',
  'edge-ordering': 'cliqueFive',
  'edge-empty': null,
}

const TEXT = {
  'input-output': 'The input is a JSON object with a friendship key that holds 1 to 14 pairs of user ids. Each pair is one existing friendship written as [user1_id, user2_id] with user1_id smaller than user2_id, and ids run from 1 to 8 in this visualizer.',
  'expected-answer': 'The answer lists each friendship that has at least three common friends, together with that common count. Rows are ordered by user1_id, then user2_id, and every other friendship is left out.',
  'common-rule': 'Two users are common friends when each of them is friends with the same third user. The check starts from an existing friendship, so users who share friends without being friends are never reported.',
  'edge-boundary': 'Exactly three common friends is enough, because the rule says at least three. In this example users 1 and 2 are friends and share friends 3, 4 and 5, so the pair is kept with a count of 3.',
  'edge-two-common': 'Two common friends fall short of the rule, so the pair is dropped. In this example users 1 and 2 share only friends 3 and 4, so the answer is empty.',
  'edge-non-friend': 'Users 1 and 6 share friends 2, 3 and 4, which is three, but they are not friends. Only existing friendships are checked, so this pair is never listed and the answer is empty.',
  'edge-lone-pair': 'A single friendship with no shared friends has a common count of 0. The step still runs, the pair is dropped, and the answer is empty.',
  'edge-clique-four': 'In a group of four friends, every pair shares the other two members, which is two common friends. Two is below three, so no pair is kept and the answer is empty.',
  'edge-clique-five': 'In a group of five, every pair shares the other three members, which is exactly three. All ten friendships are kept with a count of 3, even though the input order is shuffled.',
  'edge-ordering': 'The code sorts kept pairs by user1_id, then by user2_id. The input here is shuffled, yet the answer starts at [1,2] and ends at [4,5] in that order.',
  'edge-empty': 'An empty friendship list is rejected before any step runs. The rule needs at least one friendship to check, so the visualizer shows an input error instead of a trace.',
  'store-both-ways': 'A friendship is symmetric, so the code stores each pair in both directions. Each user then has one set that lists every friend, whichever end of the pair you start from.',
  'friend-sets': 'Two users share a friend when that third user appears in both friend sets. Intersecting the two sets gives the common-friend count for the pair.',
  'only-friendships': 'Only pairs that are already friendships are candidates for the answer. Sharing friends is not enough, because the rule starts from an existing friendship.',
  'scan-users': 'Scan every user for each friendship to test membership with both endpoints. This is correct, but it repeats a full scan for every pair.',
  'adjacency-matrix': 'Mark friendships in a grid indexed by user id and count shared columns for each pair. The ids here are small, but a grid wastes space when there are few friendships.',
  'sql-self-join': 'A database joins the friendship table to itself on the shared user, after both directions are stored. It produces the same counts, and an index on the pair keeps the join fast.',
  'chosen-strategy': 'The visualizer uses friend sets. They store only real friends, the intersection is direct, and the work matches the SQL self-join structure. The steps that follow are built from this choice.',
}

// Implementation scenes: one per trace phase. The frame's own message is appended to these sentences.
const WHY = {
  source: 'The code walks every friendship and stores it in both directions. Each user then owns a set of friends.',
  join: 'For each stored pair, the code intersects the two friend sets, and the size of the intersection is the common-friend count.',
  group: 'Only pairs with at least three common friends pass this filter. Every other pair is dropped before the answer is ordered.',
  order: 'The surviving rows are sorted by user1_id, then by user2_id. That is the order the answer must use.',
}

const endWithStop = text => (/[.!?]$/.test(text) ? text : `${text}.`)

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (WHY[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[scene.id]} ${endWithStop(step.message)}`, step }))
    return [{ title: scene.title, narration: WHY[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
