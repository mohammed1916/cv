// Encode a list of strings as "<length>#<text>" chunks, then decode by reading each length
// up to the first '#' and taking exactly that many characters. The length makes the text safe
// even when it contains '#' or digits.
// Official bounds were not verified locally (the cached raw text is empty), so none are enforced here.

export const phases = [
  { id: 'encode_init', label: 'Start encode', description: 'Begin with an empty encoded string.' },
  { id: 'encode_word', label: 'Encode word', description: 'Write the word length, a #, then the word itself.' },
  { id: 'encode_done', label: 'Encoded', description: 'All words are written into one string.' },
  { id: 'decode_init', label: 'Start decode', description: 'Begin reading at position 0.' },
  { id: 'decode_find', label: 'Read length', description: 'Find the next # and read the digits before it as a length.' },
  { id: 'decode_extract', label: 'Take word', description: 'Take exactly that many characters after the #.' },
  { id: 'decode_done', label: 'Decoded', description: 'Every chunk is read; return the list in order.' },
]

// Accepts a JSON array of strings only.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of strings, for example ["ab", ""].')
  }
  if (!Array.isArray(parsed) || parsed.some(item => typeof item !== 'string')) throw new Error('Enter a JSON array of strings.')
  return parsed
}

// Frames store counts and cursors, not copies: `shown` characters of the encoded string are visible,
// `decoded` words are in the result prefix. The scene slices the run's full encoded string and result.
export function buildTrace(strs) {
  const chunks = strs.map(text => `${text.length}#${text}`)
  const encoded = chunks.join('')
  const frames = []
  const decodedWords = []
  let shown = 0
  const push = fields => frames.push({ shown, cursor: null, hashAt: null, highlight: null, decoded: decodedWords.length, compare: null, ...fields })

  push({ phase: 'encode_init', word: null, activeLine: 2,
    why: 'We do this step and repeat it until every word is written into one string, then we read that string back. Encoding starts with an empty string, so nothing is written yet.',
    message: 'Start with an empty encoded string.' })
  strs.forEach((text, word) => {
    const start = shown
    shown += chunks[word].length
    push({
      phase: 'encode_word', word, activeLine: 4, highlight: { start, length: chunks[word].length },
      why: `Word ${word} is "${text}" with ${text.length} character(s). We write its length, then #, then the word, so the chunk is "${chunks[word]}".`,
      message: `Write "${text.length}#" then "${text}": chunk "${chunks[word]}".`,
    })
  })
  shown = encoded.length
  push({ phase: 'encode_done', word: null, activeLine: 5,
    why: `The loop stops here because every word has been written. The encoded string has ${encoded.length} character(s).`,
    message: `Encoded string has ${encoded.length} character(s).` })

  shown = encoded.length
  let i = 0
  push({ phase: 'decode_init', word: null, activeLine: 7, cursor: 0,
    why: `Decoding starts at position 0 of the ${encoded.length}-character string. The read position i marks where the next chunk begins.`,
    message: 'Start decoding at position 0.' })
  while (i < encoded.length) {
    const j = encoded.indexOf('#', i)
    push({ phase: 'decode_find', word: null, activeLine: 9, cursor: i, hashAt: j, highlight: { start: i, length: j - i + 1 },
      why: `The loop continues because ${i} is less than ${encoded.length}, so another chunk is left to read. The first # after position ${i} is at ${j}.`,
      compare: { left: { label: 'Read position', value: i }, right: { label: 'Encoded length', value: encoded.length }, op: '<', verdict: 'Still inside the string, so another chunk is read.' },
      message: `From position ${i}, the next # is at ${j}.` })
    const length = Number(encoded.slice(i, j))
    push({ phase: 'decode_find', word: null, activeLine: 10, cursor: i, hashAt: j, highlight: { start: i, length: j - i },
      why: `The digits "${encoded.slice(i, j)}" before the # form the number ${length}, so the word is the next ${length} character(s).`,
      message: `The digits before # give a length of ${length}.` })
    const word = encoded.slice(j + 1, j + 1 + length)
    decodedWords.push(word)
    i = j + 1 + length
    push({ phase: 'decode_extract', word: decodedWords.length - 1, activeLine: 11, cursor: i, highlight: { start: j + 1, length },
      why: `Skip the # at ${j} and take ${length} character(s) to get "${word}". The next chunk starts at position ${i}.`,
      message: `Take ${length} character(s): "${word}".` })
  }
  push({ phase: 'decode_done', word: null, activeLine: 13, cursor: null,
    why: `The loop stops here because the read position ${i} has reached the end of the ${encoded.length}-character string. All ${decodedWords.length} word(s) are in order.`,
    compare: { left: { label: 'Read position', value: i }, right: { label: 'Encoded length', value: encoded.length }, op: '>=', verdict: 'Reached the end, so the loop stops.' },
    message: `Decoded ${decodedWords.length} string(s).` })
  return { input: strs, encoded, result: decodedWords, frames }
}

export const code = [
  'FUNCTION encode(strs)',
  '  encoded ← ""',
  '  FOR EACH s IN strs',
  '    APPEND length(s) + "#" + s TO encoded',
  '  RETURN encoded',
  'FUNCTION decode(encoded)',
  '  result ← empty list; i ← 0',
  '  WHILE i < length(encoded)',
  '    j ← index of "#" at or after i',
  '    length ← integer value of encoded[i..j)',
  '    APPEND encoded[j+1 .. j+1+length) TO result',
  '    i ← j + 1 + length',
  '  RETURN result',
]

export const python = `def encode(strs):
    encoded = ""
    for s in strs:
        encoded += str(len(s)) + "#" + s
    return encoded


def decode(encoded):
    result = []
    i = 0
    while i < len(encoded):
        j = encoded.index("#", i)
        length = int(encoded[i:j])
        result.append(encoded[j + 1 : j + 1 + length])
        i = j + 1 + length
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 8, 7: 9, 8: 11, 9: 12, 10: 13, 11: 14, 12: 15, 13: 16 }
