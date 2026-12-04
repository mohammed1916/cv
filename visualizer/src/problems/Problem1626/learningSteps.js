// Pure learning-scene logic for 1626. No JSX here, so the node tests can import it directly.

// Authored example inputs. Each one is a different edge or requirement; none is taken from a statement.
export const edgeExamples = [
  { sceneId: 'single-player', label: 'Single player', input: '{"scores":[10],"ages":[20]}' },
  { sceneId: 'same-age-players', label: 'Same age only', input: '{"scores":[3,7,5],"ages":[4,4,4]}' },
  { sceneId: 'decreasing-scores', label: 'Scores fall with age', input: '{"scores":[9,6,2],"ages":[1,2,3]}' },
  { sceneId: 'equal-scores-and-ages', label: 'Equal scores and ages', input: '{"scores":[5,5,5],"ages":[3,3,3]}' },
  { sceneId: 'conflict-rule', label: 'Mixed ages', input: '{"scores":[6,4,9,5],"ages":[2,2,3,1]}' },
  { sceneId: 'expected-team', label: 'Strict conflict', input: '{"scores":[8,2,5],"ages":[1,3,5]}' },
]

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

// Text-only scenes. Each entry is a list of beats; a beat is 2 to 4 sentences.
const TEXT = {
  'input-output': run => [`The input gives ${run.players.length} players, each with an age and a score.`,
    'The scores and ages are parallel lists, so player i has age ages[i] and score scores[i].',
    'The answer is one number: the largest total score of a team with no conflicts.'],
  'expected-team': run => [`For this input the best team totals ${run.result}.`,
    'A team is any set of players, and the total is the sum of their scores.',
    'Only teams that pass the conflict rule count toward the answer.'],
  'conflict-rule': () => ['A conflict is a younger player who has a higher score than an older teammate.',
    'If a team contains such a pair, that team is not allowed.',
    'So within a valid team, scores never drop as age goes up.'],
  'same-age-players': () => ['Two players of the same age never conflict, because neither one is younger.',
    'Both can sit on the same team whatever their scores are.',
    'The sort keeps all same-age players together, so the scan can take them as a group.'],
  'equal-scores-and-ages': () => ['When two players have equal age and equal score, neither outscores the other.',
    'They can be on the same team, and both count toward the total.',
    'The sort breaks age ties by score, so equal pairs stay in a row with no gap.'],
  'decreasing-scores': () => ['If scores fall as age rises, each older player has a lower score than a younger one.',
    'Taking two players in that case would break the rule, so the best team is a single player.',
    'The answer is the highest score in the list.'],
  'single-player': () => ['A team of one player has no pair to conflict with.',
    'So a single player is always a valid team, and the answer is at least the largest score.',
    'With one player in the input, that player\'s score is the whole answer.'],
  'sort-before-scan': () => ['Scanning players in arbitrary order would make the conflict rule hard to check.',
    'Sorting by age first puts every younger player before the older ones.',
    'Then each later player only needs to be compared with the earlier ones.'],
  'score-ties-by-age': () => ['Players with the same age are ordered by score from low to high.',
    'That order means a same-age team already reads as a nondecreasing score chain.',
    'Nothing is lost by this tie order, because same-age players never conflict.'],
  'visual-cap': () => ['This visual caps the input at 12 players so every row stays readable.',
    'The solver itself works for any size up to the problem limit.',
    'The cap only limits what the picture can show.'],
  'chain-of-scores': () => ['After sorting by age, a team is valid when its scores never decrease along the order.',
    'Each step of the chain moves to an equal or higher score.',
    'That chain is the only shape a conflict-free team can take.'],
  'best-ending-here': () => ['For each player, ask: what is the best team that ends with this player?',
    'That team is this player\'s score plus the best team ending at some earlier, compatible player.',
    'Keeping this value per player turns the whole problem into a table fill.'],
  'extend-earlier-player': () => ['An earlier player can be extended by the current one only when the earlier score is not higher.',
    'Among all such earlier players, the one with the largest team total gives the best extension.',
    'If no earlier player fits, the current player starts a new team.'],
  'try-every-team': () => ['One approach checks every subset of players and keeps the best valid one.',
    'With n players there are 2 to the power n subsets, which grows too fast for the limit.',
    'The method is correct but too slow, so it is useful only as a check on tiny inputs.'],
  'greedy-highest-score': () => ['A tempting shortcut takes the highest-scoring player first and adds compatible players.',
    'This can miss a better team that skips the top scorer to include several medium scores.',
    'So greedy choice by score alone is not enough.'],
  'sort-by-score-only': () => ['Sorting by score alone hides the age order that the conflict rule depends on.',
    'After that sort, the younger and older players of a pair can appear in either order.',
    'The chain check then has no reliable meaning, so this order is not used.'],
  'chosen-strategy': () => ['The chosen method sorts by age and score, then fills a best-team total for each player.',
    'It takes O(n^2) time, which is fast enough for the limits and easy to trace.',
    'Each total only depends on earlier players, so the table can be built in one pass.'],
}

// Implementation scenes: each one replays the frames of one trace phase.
const PHASE_OF = { 'sort-players': 'sort', 'extend-teams': 'extend', 'report-result': 'done' }

function implementationBeats(sceneId, run) {
  const phase = PHASE_OF[sceneId]
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (sceneId === 'sort-players') return frames.map(step => ({
    narration: 'Players are sorted by age, then by score. Younger players come first, so each later player is at least as old as the ones before. ' + step.message,
    step,
  }))
  if (sceneId === 'extend-teams') return frames.map(step => ({
    narration: `Player ${step.index + 1} is now considered against the players before it. Only earlier players with a score no higher can join this team. ${step.message}`,
    step,
  }))
  return frames.map(step => ({
    narration: 'The answer is the largest value in the best-total table. Every ending player has been filled in, so the maximum is the best team. ' + step.message,
    step,
  }))
}

// Returns the beats for one scene. Trace-driven scenes take their beats from run.frames.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (PHASE_OF[scene.id]) {
    return implementationBeats(scene.id, run).map(beat => ({ title: scene.title, ...beat }))
  }
  const make = TEXT[scene.id]
  const lines = make ? make(run) : [scene.title + '.']
  return [{ title: scene.title, narration: lines.join(' '), step: null }]
}

export { sentences }
