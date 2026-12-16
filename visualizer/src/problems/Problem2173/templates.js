// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template labels consecutive wins with a gaps-and-islands difference, then takes the longest run per player.

const SIMILAR = [
  { number: 601, title: 'Human Traffic of Stadium', relation: 'similar_to', pattern: 'consecutive rows grouped by a row-number difference' },
  { number: 1204, title: 'Last Person to Fit in the Bus', relation: 'similar_to', pattern: 'running totals with a window function' },
];

const CODE = `WITH ordered AS (
  SELECT player_id, match_day, result,
    ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY match_day) AS seq
  FROM Matches
),
wins AS (
  SELECT player_id, seq,
    seq - ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY match_day) AS island
  FROM ordered
  WHERE result = 'Win'
),
streaks AS (
  SELECT player_id, COUNT(*) AS len
  FROM wins
  GROUP BY player_id, island
),
best AS (
  SELECT player_id, MAX(len) AS longest_streak
  FROM streaks
  GROUP BY player_id
)
SELECT p.player_id, COALESCE(b.longest_streak, 0) AS longest_streak
FROM Players p
LEFT JOIN best b ON b.player_id = p.player_id`;

export const template = {
  category: 'Database',
  pattern: 'Gaps and islands',
  templateName: 'sql-gaps-islands-streak',
  title: 'Longest winning streak',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Streak condition', text: 'Change the WHERE filter to count losses or draws instead of wins.' },
    { name: 'Ordering column', text: 'Order the row numbers by the date or sequence column that defines the play order.' },
    { name: 'Players with no wins', text: 'The LEFT JOIN with COALESCE keeps players whose streak is zero.' },
  ],
  patterns: [
    { name: 'Row number difference', text: 'Within one run of wins, both row numbers rise together, so their difference is constant.' },
    { name: 'Group by island', text: 'Grouping on player and the difference turns each run into one group.' },
    { name: 'Keep every player', text: 'Start from all players so those without a win still appear with zero.' },
  ],
};
