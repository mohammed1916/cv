import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort every question with exact BigInt cross-multiplication, then take the first.
function oracle({ questions, answers }) {
  if (questions.length === 0) return null
  const accepted = new Map()
  for (const answer of answers) if (answer.is_accepted === 1) accepted.set(answer.question_id, (accepted.get(answer.question_id) ?? 0) + 1)
  const scored = questions.map(question => ({
    id: question.id,
    num: BigInt(question.submissions === 0 ? 0 : accepted.get(question.id) ?? 0),
    den: BigInt(question.submissions === 0 ? 1 : question.submissions),
  }))
  scored.sort((a, b) => {
    // a.rate > b.rate exactly when a.num * b.den > b.num * a.den, so a sorts first when that cross product is larger.
    const cross = a.num * b.den - b.num * a.den
    if (cross !== 0n) return cross > 0n ? -1 : 1
    return a.id - b.id
  })
  return scored[0].id
}

function generator(seed) {
  let state = seed
  return bound => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % bound
  }
}

test('random tables agree with the exact sort oracle, including ties and zero submissions', () => {
  const next = generator(17)
  let ties = 0
  for (let trial = 0; trial < 400; trial++) {
    const questionCount = next(7)
    const questions = Array.from({ length: questionCount }, (_, i) => ({ id: 10 + i * 3, submissions: next(6) }))
    const answers = Array.from({ length: next(15) }, (_, i) => ({
      id: i + 1,
      question_id: next(3) === 0 ? 999 : 10 + next(questionCount + 1) * 3, // some answers match no question
      answer_id: i,
      is_accepted: next(3) === 0 ? 0 : 1,
    }))
    const text = JSON.stringify({ questions, answers })
    const run = buildTrace(parseInput(text))
    assert.equal(run.result, oracle({ questions, answers }), text)
    if (questionCount > 1) ties++
  }
  assert.ok(ties > 100)
})

test('ties go to the smaller question id; zero submissions count as rate zero', () => {
  // Two questions with the same rate 1/2: id 4 should win over id 9.
  const tied = { questions: [{ id: 9, submissions: 2 }, { id: 4, submissions: 2 }], answers: [{ question_id: 9, is_accepted: 1 }, { question_id: 4, is_accepted: 1 }] }
  assert.equal(buildTrace(parseInput(JSON.stringify(tied))).result, 4)
  // Question 1 has zero submissions (rate 0) and question 2 has rate 1/1, so question 2 wins.
  const zero = { questions: [{ id: 1, submissions: 0 }, { id: 2, submissions: 1 }], answers: [{ question_id: 2, is_accepted: 1 }] }
  assert.equal(buildTrace(parseInput(JSON.stringify(zero))).result, 2)
  // With no accepted answers both rates are 0, so the smaller id wins.
  const bothZero = { questions: [{ id: 1, submissions: 0 }, { id: 2, submissions: 1 }], answers: [] }
  assert.equal(buildTrace(parseInput(JSON.stringify(bothZero))).result, 1)
})

test('no questions returns null, and rows with no accepted answers score zero', () => {
  assert.equal(buildTrace(parseInput('{"questions":[],"answers":[]}')).result, null)
  const noAccepted = { questions: [{ id: 5, submissions: 4 }], answers: [{ question_id: 5, is_accepted: 0 }] }
  assert.equal(buildTrace(parseInput(JSON.stringify(noAccepted))).result, 5)
})

test('rejects invalid input', () => {
  assert.throws(() => parseInput('[]'), /"questions" and "answers"/)
  assert.throws(() => parseInput('{"questions":[{"id":1,"submissions":-1}],"answers":[]}'), /submissions/)
  assert.throws(() => parseInput('{"questions":[{"id":1,"submissions":1},{"id":1,"submissions":2}],"answers":[]}'), /unique/)
  assert.throws(() => parseInput('{"questions":[],"answers":[{"question_id":1,"is_accepted":2}]}'), /0 or 1/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const text = JSON.stringify({ questions: [{ id: 11, submissions: 3 }, { id: 12, submissions: 5 }], answers: [{ question_id: 11, is_accepted: 1 }, { question_id: 12, is_accepted: 1 }] })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).result, run.result)
  assert.equal(run.result, 11)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"questions":[{"id":1,"submissions":1}],"answers":[]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [
    { questions: [{ id: 11, submissions: 3 }, { id: 12, submissions: 5 }, { id: 13, submissions: 7 }], answers: [{ question_id: 11, is_accepted: 1 }, { question_id: 11, is_accepted: 1 }, { question_id: 12, is_accepted: 1 }] },
    { questions: [], answers: [] },
    { questions: [{ id: 2, submissions: 0 }, { id: 1, submissions: 0 }], answers: [] },
    { questions: [{ id: 9, submissions: 2 }, { id: 4, submissions: 2 }], answers: [{ question_id: 9, is_accepted: 1 }, { question_id: 4, is_accepted: 1 }] },
  ]
  const script = `${python}\nimport json, sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([highest_answer_rate(c["questions"], c["answers"]) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c), JSON.stringify(c)))
})
