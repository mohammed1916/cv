export const phases = [
  { id: 'start', label: 'Start', description: 'Split the text into words and start an empty result list.' },
  { id: 'scan', label: 'Scan triple', description: 'Look at three consecutive words and test the first two against the phrase.' },
  { id: 'collect', label: 'Collect word', description: 'The phrase matched, so record the word that follows it.' },
  { id: 'done', label: 'Complete', description: 'Return every collected word in text order.' },
]

export const code = `function followingWords(words, first, second) {
  const collected = []
  for (let i = 0; i + 2 < words.length; i++) {
    if (words[i] === first && words[i + 1] === second) {
      collected.push(words[i + 2])
    }
  }
  return collected
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def following_words(words, first, second):
    collected = []
    for i in range(len(words) - 2):
        if words[i] == first and words[i + 1] == second:
            collected.append(words[i + 2])
    return collected
`

const codeLine = key => code.findIndex(line => line.text.includes(key)) + 1
const pythonLine = key => python.split('\n').findIndex(line => line.includes(key)) + 1

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"text": "red blue red", "first": "red", "second": "blue"}.')
  const { first, second } = input
  const words = typeof input.text === 'string' ? input.text.split(' ') : null
  if (!words || words.length < 1 || words.length > 30 || !words.every(w => /^[a-z]+$/.test(w))) throw new Error('text must be 1 to 30 lowercase words separated by single spaces.')
  if (typeof first !== 'string' || !/^[a-z]+$/.test(first) || typeof second !== 'string' || !/^[a-z]+$/.test(second)) throw new Error('first and second must be lowercase words.')
  return { words, first, second }
}

export function buildTrace({ words, first, second }) {
  const frames = []
  const collected = []
  const push = (phase, key, message, extra = {}, pyKey = key, narration = {}) => frames.push({
    phase,
    activeLine: codeLine(key),
    pythonLine: pythonLine(pyKey),
    message,
    ...narration,
    state: { words, first, second, index: null, window: [], collected: [...collected], ...extra },
  })

  push('start', 'const collected = []', 'Start with an empty result and the full word list.', {}, 'collected = []', { why: 'Nothing has been checked yet, so the result starts empty and the full word list is ready. Each window of three words is checked in turn.' })
  for (let i = 0; i + 2 < words.length; i++) {
    const window = words.slice(i, i + 3)
    const matched = window[0] === first && window[1] === second
    push('scan', 'if (words[i] === first', `Window ${i}: "${window.join(' ')}". ${matched ? 'The phrase matches.' : 'The phrase does not match.'}`, { index: i, window }, 'if words[i] == first', { why: `We repeat this check for each window of three words. Window ${i} starts with "${window[0]}" and "${window[1]}", and ${matched ? `both match the phrase, so "${window[2]}" is recorded next.` : 'the phrase does not match, so nothing is recorded and the window slides on.'}`, compare: { left: { label: 'Word at window start', value: window[0] }, right: { label: 'First word of phrase', value: first }, op: window[0] === first ? '==' : '!=', verdict: matched ? 'Both words match, so the phrase is found.' : (window[0] === first ? 'The first word matches, but the second does not.' : 'The first word differs, so this window is skipped.') } })
    if (matched) {
      collected.push(window[2])
      push('collect', 'collected.push', `Record "${window[2]}", the word after the matched phrase.`, { index: i, window }, 'collected.append', { why: `The phrase matched, so the word after it, "${window[2]}", joins the result. Results keep text order, so it is appended at the end.` })
    }
  }
  push('done', 'return collected', collected.length ? `Result: ${collected.join(', ')}.` : 'No phrase match, so the result is empty.', {}, 'return collected', { why: `The loop stops here because the last full window of three words has been checked. The result holds ${collected.length} word${collected.length === 1 ? '' : 's'}, in the order they appeared.` })
  return { input: { words, first, second }, result: [...collected], frames }
}

export const inputLabel = 'Object with text, first and second'
export const complexity = 'O(n) over the words, checking a window of three words at each start position.'
export const examples = [
  { label: 'Two matches', input: '{"text": "the cat was the cat ran", "first": "the", "second": "cat"}' },
  { label: 'Overlapping', input: '{"text": "go go go", "first": "go", "second": "go"}' },
  { label: 'Same word for both', input: '{"text":"red","first":"red","second":"red"}' },
  { label: 'Closest pair is adjacent', input: '{"text":"red blue red","first":"red","second":"blue"}' },
  { label: 'Repeated pattern, distance one', input: '{"text":"a b a b","first":"a","second":"b"}' },
  { label: 'Largest input: thirty words', input: '{"text":"ant bee cat bee cat bee cat bee cat bee cat bee cat bee cat bee cat bee cat bee cat bee cat bee cat bee cat bee cat dog","first":"ant","second":"dog"}' },
  { label: 'Long run: thirty words', input: '{"text":"ant elk ant elk dog dog cat cat elk cat cat ant elk dog bee elk dog dog elk elk ant ant dog dog ant bee cat ant bee bee","first":"ant","second":"elk"}' },
]
