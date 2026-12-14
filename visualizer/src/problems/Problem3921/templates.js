// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def score_validator(events):\n    score = 0\n    wickets = 0\n    for token in events:\n        if token in (\"0\", \"1\", \"2\", \"3\", \"4\", \"6\"):\n            score += int(token)\n        elif token in (\"WD\", \"NB\"):\n            score += 1\n        else:\n            wickets += 1\n        if wickets == 10:\n            break\n    return [score, wickets]";

export const template = {
  category: "Array",
  pattern: "Array + Simulation",
  templateName: "score-validator",
  title: "Score Validator",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Walk the event tokens, add runs or extras to the score, and stop the moment the tenth wicket falls." }],
};
