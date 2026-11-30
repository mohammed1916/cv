// Bottom-up dynamic programming over text prefixes (rows) and pattern prefixes (columns).
// dp[i][j] is true when the first i text characters match the first j pattern tokens.
// Pseudocode indexes the pattern from 1, so pattern[j] is the j-th token.

export const phases = [
  { id: 'init', label: 'Set up table', description: 'Empty text matches empty pattern, so dp[0][0] is true. A starred token can also match empty text by being dropped.' },
  { id: 'check', label: 'Check cell', description: 'Visit the cell for this text prefix and pattern prefix.' },
  { id: 'star_check', label: 'Starred token', description: 'The last pattern token is starred: it can be dropped or can absorb one more matching character.' },
  { id: 'star_zero', label: 'Zero copies', description: 'Drop the token and its star, so the cell copies the value two pattern columns back.' },
  { id: 'star_multi', label: 'One more copy', description: 'If the last text character matches the token before the star, the same starred token can absorb it.' },
  { id: 'star_result', label: 'Starred result', description: 'The cell is true when either choice leads to a match.' },
  { id: 'char_or_dot', label: 'Character test', description: 'Test whether the last text character equals the token, or the token is a dot.' },
  { id: 'char_result', label: 'Character result', description: 'Both the character test and the diagonal cell must be true.' },
  { id: 'done', label: 'Complete', description: 'Return the value of the bottom-right cell: the whole text against the whole pattern.' },
]

// Official constraints: 0 <= text.length <= 20, 1 <= pattern.length <= 20, lowercase letters in text,
// and pattern made of lowercase letters, '.' and '*', where every '*' follows a letter or a dot.
export function parseInput(raw) {
  let input
  try {
    input = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON object such as {"text": "aab", "pattern": "c*a*b"}.')
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Enter a JSON object with "text" and "pattern" fields.')
  }
  const { text, pattern } = input
  if (typeof text !== 'string' || text.length > 20 || !/^[a-z]*$/.test(text)) {
    throw new Error('text must be 0 to 20 lowercase letters.')
  }
  if (typeof pattern !== 'string' || pattern.length < 1 || pattern.length > 20 || !/^[a-z.*]+$/.test(pattern)) {
    throw new Error('pattern must be 1 to 20 characters: lowercase letters, "." and "*".')
  }
  if (pattern[0] === '*' || pattern.includes('**')) {
    throw new Error('Each "*" must follow a letter or a dot, and stars cannot be adjacent.')
  }
  return { text, pattern }
}

const matchesChar = (char, token) => token === '.' || token === char

export function buildTrace({ text, pattern }) {
  const m = text.length
  const n = pattern.length
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false))
  const frames = []
  // Every frame stores its own copy of the table, so earlier frames never show later cells.
  const push = (phase, activeLine, i, j, message, extra = {}) => frames.push({
    phase, activeLine, i, j, message, table: dp.map(row => [...row]),
    why: extra.why ?? null, compare: extra.compare ?? null,
  })

  dp[0][0] = true
  push('init', 3, 0, 0, 'Empty text matches empty pattern, so dp[0][0] is true.', { why: 'The empty prefix matches the empty pattern, which is the base case for every other cell.' })
  for (let j = 1; j <= n; j++) {
    if (pattern[j - 1] === '*') {
      dp[0][j] = dp[0][j - 2]
      push('init', 5, 0, j, `With empty text, the starred token at pattern position ${j} can only be dropped, so dp[0][${j}] copies dp[0][${j - 2}] = ${dp[0][j]}.`, { why: `No text is left, so the star on "${pattern[j - 2]}" can only be dropped, and that leaves the value of dp[0][${j - 2}].` })
    }
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const c = text[i - 1]
      const token = pattern[j - 1]
      push('check', 7, i, j, `Cell (${i}, ${j}): text prefix "${text.slice(0, i)}" against pattern prefix "${pattern.slice(0, j)}".`, { why: `Cell (${i}, ${j}) can only use cells already filled above or to the left, such as dp[${i - 1}][${j - 1}] and dp[${i}][${j - 1}].` })
      if (token === '*') {
        const starred = pattern[j - 2]
        push('star_check', 8, i, j, `Pattern position ${j} is a star repeating "${starred}". Two choices remain: zero copies or one more copy.`, { why: `The star on "${starred}" can match zero copies or take on text character "${c}", so this cell must weigh both choices.` })
        dp[i][j] = dp[i][j - 2]
        push('star_zero', 9, i, j, `Zero copies: take dp[${i}][${j - 2}] = ${dp[i][j]}.`, { why: `Dropping "${starred}*" leaves pattern prefix "${pattern.slice(0, j - 2)}", so the cell starts from dp[${i}][${j - 2}] = ${dp[i][j]}.` })
        const matches = matchesChar(c, starred)
        const oneMore = matches && dp[i - 1][j]
        if (oneMore) dp[i][j] = true
        push('star_multi', 10, i, j, matches
          ? `"${c}" matches "${starred}", and dp[${i - 1}][${j}] is ${dp[i - 1][j]}, so one more copy ${oneMore ? 'makes the cell true' : 'does not help'}.`
          : `"${c}" does not match "${starred}", so the one-more-copy choice is unavailable.`, {
          why: 'One more copy is allowed only when the newest text character fits the token before the star.',
          compare: { left: { label: 'Text character', value: c }, right: { label: 'Starred token', value: starred }, op: matches ? '=' : '≠', verdict: matches ? 'It matches, so one more copy may be possible.' : 'It does not match, so this choice is unavailable.' },
        })
        push('star_result', 10, i, j, `Cell (${i}, ${j}) is ${dp[i][j]}.`, { why: `Cell (${i}, ${j}) is ${dp[i][j]} because the zero-copy value dp[${i}][${j - 2}] is ${dp[i][j - 2]} and the one-more-copy check ${dp[i][j] && dp[i][j - 2] !== dp[i][j] ? 'turned it true' : 'added nothing new'}.` })
      } else {
        const ok = matchesChar(c, token)
        push('char_or_dot', 11, i, j, `"${c}" against "${token}": ${token === '.' ? 'a dot matches any character' : ok ? 'they are equal' : 'they differ'}.`, { why: 'A plain token must equal the newest text character, unless it is a dot that matches anything.', compare: { left: { label: 'Text character', value: c }, right: { label: 'Pattern token', value: token }, op: ok ? '=' : '≠', verdict: token === '.' ? 'A dot matches any character.' : ok ? 'They are equal, so the diagonal cell decides.' : 'They differ, so this cell is false.' } })
        dp[i][j] = ok && dp[i - 1][j - 1]
        push('char_result', 11, i, j, `Cell (${i}, ${j}) is ${dp[i][j]}: the character test must pass and dp[${i - 1}][${j - 1}] must be true.`, { why: `"${c}" ${ok ? 'matches' : 'does not match'} "${token}", and the diagonal dp[${i - 1}][${j - 1}] is ${dp[i - 1][j - 1]}, so the cell is ${dp[i][j]}.` })
      }
    }
  }

  const result = dp[m][n]
  push('done', 12, m, n, `The whole text ${result ? 'matches' : 'does not match'} the whole pattern.`, { why: `dp[${m}][${n}] covers the whole text of length ${m} and the whole pattern of length ${n}, so its value ${result} is the answer.` })
  return { input: { text, pattern }, result, frames }
}

export const code = [
  'FUNCTION isMatch(text, pattern)',
  '  m ← length(text), n ← length(pattern); pattern[j] is the j-th token (1-based)',
  '  dp[0][0] ← true, every other cell starts false',
  '  FOR j ← 1 TO n',
  '    IF pattern[j] is "*" THEN dp[0][j] ← dp[0][j-2]',
  '  FOR i ← 1 TO m',
  '    FOR j ← 1 TO n',
  '      IF pattern[j] is "*" THEN',
  '        dp[i][j] ← dp[i][j-2]                              (zero copies)',
  '        IF text[i] matches pattern[j-1] AND dp[i-1][j] THEN dp[i][j] ← true   (one more copy)',
  '      ELSE dp[i][j] ← text[i] matches pattern[j] AND dp[i-1][j-1]',
  '  RETURN dp[m][n]',
]

export const python = `def matches(char, token):
    return token == '.' or token == char

def is_match(text, pattern):
    m, n = len(text), len(pattern)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for j in range(1, n + 1):
        if pattern[j - 1] == '*':
            dp[0][j] = dp[0][j - 2]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if pattern[j - 1] == '*':
                dp[i][j] = dp[i][j - 2]
                if matches(text[i - 1], pattern[j - 2]) and dp[i - 1][j]:
                    dp[i][j] = True
            else:
                dp[i][j] = matches(text[i - 1], pattern[j - 1]) and dp[i - 1][j - 1]
    return dp[m][n]`

// Pseudocode line -> Python line (the if/else header or the action it governs).
export const pythonLineMap = { 1: 4, 2: 5, 3: 7, 4: 8, 5: 9, 6: 11, 7: 12, 8: 13, 9: 14, 10: 15, 11: 18, 12: 19 }
