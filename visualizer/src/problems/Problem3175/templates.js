// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Player zero is champion and the others wait in line. Simulate each game until one champion wins k games in a row.

const SIMILAR = [
  { number: 1700, title: 'Number of Students Unable to Eat Lunch', relation: 'similar_to', pattern: 'queue with a rule that rotates' },
  { number: 933, title: 'Number of Recent Calls', relation: 'similar_to', pattern: 'a queue used as a stream' },
  { number: 346, title: 'Moving Average from Data Stream', relation: 'similar_to', pattern: 'simulate a stream' },
];

const CODE = `from collections import deque
line = deque(range(len(skills)))
champion, streak = line.popleft(), 0
while True:
    challenger = line.popleft()
    winner = champion if skills[champion] > skills[challenger] else challenger
    loser = challenger if winner == champion else champion
    line.append(loser)
    if winner == champion: streak += 1
    else: champion, streak = challenger, 1
    if streak == k: return champion
`;

export const template = {
  category: 'Queue',
  pattern: 'Simulate the line with a winner streak',
  templateName: 'winner-streak-queue',
  title: 'Find the First Player to Win K Games in a Row',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Streak length', text: 'Change k to change the wins needed.' },
    { name: 'Ties', text: 'Equal skill goes to the rule’s winner.' },
    { name: 'Waiting line', text: 'Losers go to the back of the line.' },
  ],
  patterns: [
    { name: 'Queue rotation', text: 'The loser joins the back.' },
    { name: 'Streak counter', text: 'Consecutive wins reset when the champion changes.' },
    { name: 'Early stop', text: 'Stop as soon as the streak reaches k.' },
  ],
};
