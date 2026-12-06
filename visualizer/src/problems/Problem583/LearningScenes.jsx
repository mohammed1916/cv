// Guided-story scenes for Delete Operation for Two Strings. Each scene covers one kind of table step, and it
// draws every trace frame of that kind, using the table snapshot stored in the frame.
import DeleteOperationScene from './DeleteOperationScene'

// Scene ids are stable keys for the guided story. Each one lists the trace phases it covers.
const SCENE_PHASES = {
  'table-setup': ['init'],
  'compare-characters': ['check_char'],
  'match-extend': ['char_match'],
  'no-match-keep-best': ['char_nomatch'],
  'lcs-corner': ['compute_lcs'],
  'deletion-count': ['done'],
}

const SCENE_TITLES = {
  'table-setup': 'Build the table of prefix results',
  'compare-characters': 'Compare the two characters for this cell',
  'match-extend': 'Matching characters extend the diagonal',
  'no-match-keep-best': 'Mismatched characters keep the better neighbour',
  'lcs-corner': 'Read the longest common subsequence',
  'deletion-count': 'Count the deletions',
}

// Narration written for this visual. Each one says what the step does and why it is needed.
const SCENE_TEXT = {
  'table-setup': 'Each row stands for a prefix of s1 and each column for a prefix of s2. The zero row and column cover the empty prefixes, so every later cell has a value to build on.',
  'compare-characters': 'Each cell looks at the last character of its two prefixes. Whether those characters match decides which rule fills the cell.',
  'match-extend': 'When the two characters match, both strings can keep that character. The cell takes the diagonal value and adds one.',
  'no-match-keep-best': 'When the characters differ, one of them has to be dropped. The cell copies the larger neighbour, which covers both ways of dropping.',
  'lcs-corner': 'After the last row and column are filled, the bottom-right cell holds the longest common subsequence of the full strings.',
  'deletion-count': 'Every character outside the common subsequence is deleted once. The total length minus twice the common length gives the deletions.',
}

export function getLearningSteps({ scene, run }) {
  const phases = SCENE_PHASES[scene?.id]
  if (!phases || !run) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: SCENE_TITLES[scene.id], narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

// Draws the table for the current beat. The frame carries the table, the compared characters and the result.
export default function DeleteLearningScene({ beat, run }) {
  const frame = beat?.frame ?? null
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <h3 style={{ margin: 0, fontSize: 15 }}>{beat?.title ?? SCENE_TITLES[beat?.scene?.id] ?? ''}</h3>
      {frame ? <DeleteOperationScene run={run} step={frame} /> : null}
      {frame?.why ? <p style={{ margin: 0, fontSize: 13 }}>{frame.why}</p> : null}
    </div>
  )
}
