// SQL problem. This is a PROCEDURAL EMULATION of the query over the project's authored tables:
//   SELECT q.id FROM questions q LEFT JOIN answers a ON q.id = a.question_id AND a.is_accepted = 1
//   GROUP BY q.id ... rate = accepted_count / submissions (0 when submissions = 0)
//   ORDER BY rate DESC, id ASC LIMIT 1
// The table shape (questions with submissions, answers with is_accepted) is this project's authored schema.
// It has NOT been verified against the official table definitions, so the rate rule here is not an official claim.

export const phases = [
  { id: 'load_questions', label: 'Load questions', description: 'Read every question with its submission count.' },
  { id: 'load_answers', label: 'Filter answers', description: 'Keep only the accepted answer rows.' },
  { id: 'join_data', label: 'JOIN', description: 'Match accepted answers to their question.' },
  { id: 'aggregate', label: 'GROUP BY', description: 'Count the accepted answers for one question.' },
  { id: 'calculate_rate', label: 'Rate', description: 'Compute accepted ÷ submissions for every question. Zero when submissions is zero.' },
  { id: 'find_highest', label: 'Best so far', description: 'Compare this rate with the best so far: higher rate wins, and a tie goes to the smaller id.' },
  { id: 'done', label: 'Result', description: 'Return the id of the best question, or null when there are no questions.' },
]

// Rates are compared as exact fractions. The table shows three decimals, as the query rounds to.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with "questions" and "answers" arrays.')
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.questions) || !Array.isArray(data.answers)) {
    throw new Error('Enter a JSON object with "questions" and "answers" arrays.')
  }
  const questions = data.questions.map((question, index) => {
    if (!Number.isInteger(question?.id) || !Number.isInteger(question?.submissions) || question.submissions < 0) {
      throw new Error(`Question ${index + 1}: id must be an integer and submissions must be an integer of 0 or more.`)
    }
    return { id: question.id, submissions: question.submissions }
  })
  if (new Set(questions.map(question => question.id)).size !== questions.length) throw new Error('Question ids must be unique.')
  const answers = data.answers.map((answer, index) => {
    if (!Number.isInteger(answer?.question_id)) throw new Error(`Answer ${index + 1}: question_id must be an integer.`)
    if (answer.is_accepted !== 0 && answer.is_accepted !== 1) throw new Error(`Answer ${index + 1}: is_accepted must be 0 or 1.`)
    return { question_id: answer.question_id, is_accepted: answer.is_accepted }
  })
  return { questions, answers }
}

// Exact comparison: a row beats another when its fraction is larger, or equal with a smaller id.
// A zero-submission question has rate 0: its numerator is 0 and its denominator is 1.
function fraction(row) {
  return row.submissions === 0 ? { num: 0, den: 1 } : { num: row.accepted, den: row.submissions }
}

function beats(a, b) {
  const x = fraction(a)
  const y = fraction(b)
  const left = x.num * y.den
  const right = y.num * x.den
  if (left !== right) return left > right
  return a.questionId < b.questionId
}

export function buildTrace({ questions, answers }) {
  const frames = []
  const accepted = []
  const rows = []
  let best = null
  const snapshot = () => rows.map(row => ({ ...row }))
  const push = fields => frames.push({
    questionId: null, matches: null, rows: snapshot(), best: best ? { ...best } : null, result: null, ...fields,
  })

  push({ phase: 'load_questions', activeLine: 2,
    message: questions.length ? `Load ${questions.length} question(s).` : 'No questions, so the result is null.' })
  push({ phase: 'load_answers', activeLine: 3,
    message: `Keep the answers with is_accepted = 1.` })
  for (const answer of answers) if (answer.is_accepted === 1) accepted.push(answer)
  push({ phase: 'load_answers', activeLine: 3,
    message: `${accepted.length} accepted answer row(s) kept out of ${answers.length}.` })

  for (const question of questions) {
    const matches = accepted.filter(answer => answer.question_id === question.id).length
    push({ phase: 'join_data', questionId: question.id, matches, activeLine: 4,
      message: `Join question ${question.id} to ${matches} accepted answer row(s).` })
    rows.push({ questionId: question.id, submissions: question.submissions, accepted: matches, rate: null })
    push({ phase: 'aggregate', questionId: question.id, matches, activeLine: 5,
      message: `Question ${question.id}: accepted count ${matches}, submissions ${question.submissions}.` })
  }

  for (const row of rows) {
    row.rate = row.submissions === 0 ? '0.000' : (row.accepted / row.submissions).toFixed(3)
  }
  push({ phase: 'calculate_rate', activeLine: 6,
    message: rows.length ? 'Rate = accepted count ÷ submissions, shown to three decimals.' : 'No rows to rate.' })

  for (const row of rows) {
    if (best === null || beats(row, best)) best = { ...row }
    push({ phase: 'find_highest', questionId: row.questionId, activeLine: 7,
      message: `Question ${row.questionId} has rate ${row.rate}. Best so far: ${best.questionId} (${best.rate}).` })
  }

  const result = best ? best.questionId : null
  push({ phase: 'done', questionId: result, result, activeLine: 8,
    message: result === null ? 'Result: null, because there are no questions.' : `Result: question ${result}.` })
  return { input: { questions, answers }, result, frames }
}

export const code = [
  'SELECT q.id  -- question with the highest answer rate',
  '  FROM questions AS q',
  '  FILTER answers WHERE is_accepted = 1',
  '  LEFT JOIN accepted ON q.id = question_id',
  '  GROUP BY q.id: accepted_count ← COUNT(joined answers)',
  '  rate ← accepted_count / submissions, 0 when submissions = 0',
  '  ORDER BY rate DESC, id ASC, keep the first row',
  '  RETURN that id, or null when there are no questions',
]

export const python = `from fractions import Fraction

def highest_answer_rate(questions, answers):
    rows = list(questions)
    accepted = [a for a in answers if a["is_accepted"] == 1]
    counts = {q["id"]: 0 for q in rows}
    for a in accepted:
        if a["question_id"] in counts:
            counts[a["question_id"]] += 1
    best = None
    for q in rows:
        s = q["submissions"]
        rate = Fraction(counts[q["id"]], s) if s > 0 else Fraction(0)
        key = (-rate, q["id"])
        if best is None or key < best[0]:
            best = (key, q["id"])
    return best[1] if best else None`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 6, 5: 8, 6: 12, 7: 14, 8: 16 }
