// Two hash maps and a counter: a long URL gets the next short code the first time it is seen,
// and the reverse map turns a code back into its long URL. The tiny host is a fixed prefix.
export const PREFIX = 'https://tiny.example/'

export const phases = [
  { id: 'init', label: 'Start', description: 'Create two empty maps (long to code, code to long) and a counter at zero.' },
  { id: 'lookup', label: 'Look up URL', description: 'Check whether this long URL already has a code.' },
  { id: 'assign', label: 'Assign code', description: 'A new URL gets the current counter value as its code, and the counter moves on.' },
  { id: 'store', label: 'Store both ways', description: 'Save the code in both maps so encode and decode can each find the other side.' },
  { id: 'encoded', label: 'Tiny URL', description: 'Return the prefix joined with the code.' },
  { id: 'extract', label: 'Extract code', description: 'Decoding takes the last path segment of the tiny URL as the code.' },
  { id: 'decoded', label: 'Decoded', description: 'Look the code up in the reverse map to recover the long URL.' },
  { id: 'done', label: 'Complete', description: 'Every URL round-tripped through encode and decode.' },
]

// Structure: one URL per line, each an http or https URL with no spaces, at most 10000 characters (official bound not verified).
// Visual limit: the picture shows at most 8 URLs; the solver itself has no such limit.
export const VISUAL_URL_LIMIT = 8

export function parseInput(text) {
  const urls = String(text ?? '').split('\n').map(line => line.trim()).filter(Boolean)
  if (urls.length === 0) throw new Error('Enter at least one URL, one per line.')
  urls.forEach(url => {
    if (!/^https?:\/\/\S+$/.test(url)) throw new Error(`"${url.slice(0, 40)}" is not an http or https URL without spaces.`)
    if (url.length > 10000) throw new Error('Each URL may have at most 10000 characters.')
  })
  if (urls.length > VISUAL_URL_LIMIT) throw new Error(`This picture shows at most ${VISUAL_URL_LIMIT} URLs (a visual limit).`)
  return urls
}

export function buildTrace(urls) {
  const frames = []
  const urlToCode = new Map()
  const codeToUrl = new Map()
  let counter = 0
  const results = []
  const snapshot = () => ({ urlToCode: [...urlToCode.entries()], codeToUrl: [...codeToUrl.entries()], counter })
  const push = fields => frames.push({ urls, ...snapshot(), url: null, code: null, tinyUrl: null, decoded: null, reused: false, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'We encode and then decode each URL, and repeat for every URL in the list. The maps start empty so the first URL gets code 0.', message: 'Start with empty maps and a counter at 0.' })

  for (const url of urls) {
    push({ phase: 'lookup', activeLine: 4, url, why: `Before giving ${url} a code, check the long-to-code map. A repeated URL must reuse its code, so one long URL always has one tiny URL.`, message: `Encode ${url}: is this URL already stored?` })
    let code
    if (urlToCode.has(url)) {
      code = urlToCode.get(url)
      push({ phase: 'encoded', activeLine: 8, url, code, reused: true, tinyUrl: PREFIX + code, why: `${url} is already in the map with code ${code}, so that code is reused and the counter does not move.`, message: `Seen before: reuse code ${code}.` })
    } else {
      code = String(counter)
      push({ phase: 'assign', activeLine: 6, url, code, why: `${url} is new, so it takes the current counter value ${code}. The counter then moves on, so the next new URL gets a different code.`, message: `New URL: the counter gives code ${code}.` })
      counter++
      urlToCode.set(url, code)
      codeToUrl.set(code, url)
      push({ phase: 'store', activeLine: 7, url, code, why: `Encode looks up URLs and decode looks up codes, so the code is written to both maps. Without the reverse entry, ${code} could not be decoded.`, message: `Store ${code} → ${url} and ${url} → ${code}.` })
      push({ phase: 'encoded', activeLine: 8, url, code, tinyUrl: PREFIX + code, why: `The tiny URL is the fixed prefix followed by the code ${code}. This is the answer that encode returns.`, message: `Tiny URL: ${PREFIX + code}.` })
    }
    const tinyUrl = PREFIX + code

    const extracted = tinyUrl.slice(tinyUrl.lastIndexOf('/') + 1)
    push({ phase: 'extract', activeLine: 10, url, code: extracted, tinyUrl, why: `Decode only reads the last path segment of ${tinyUrl}. That segment is ${extracted}, which is the key for the reverse map.`, message: `Decode ${tinyUrl}: the last segment is ${extracted}.` })
    const decoded = codeToUrl.get(extracted)
    push({ phase: 'decoded', activeLine: 11, url, code: extracted, tinyUrl, decoded, why: `The reverse map turns ${extracted} back into ${decoded}. The round trip works when this equals the original ${url}.`, message: `${extracted} maps back to ${decoded}.` })
    results.push(decoded)
  }

  push({ phase: 'done', activeLine: 11, url: null, code: null, tinyUrl: null, decoded: null, why: `The loop stops here because every URL in the list has been encoded and decoded. ${results.length} round trip${results.length === 1 ? '' : 's'} finished.`, message: `Done. ${results.length} round trip${results.length === 1 ? '' : 's'} succeeded.` })
  return { input: urls, result: results, frames }
}

export const code = [
  'CLASS Codec',
  '  urlToCode ← empty map;  codeToUrl ← empty map;  counter ← 0',
  '  FUNCTION encode(longUrl)',
  '    IF longUrl IS IN urlToCode THEN code ← urlToCode[longUrl]',
  '    ELSE',
  '      code ← counter;  counter ← counter + 1',
  '      urlToCode[longUrl] ← code;  codeToUrl[code] ← longUrl',
  '    RETURN PREFIX + code',
  '  FUNCTION decode(shortUrl)',
  '    code ← last path segment of shortUrl',
  '    RETURN codeToUrl[code]',
]

export const python = `PREFIX = 'https://tiny.example/'

class Codec:
    def __init__(self):
        self.url_to_code = {}
        self.code_to_url = {}
        self.counter = 0

    def encode(self, long_url):
        if long_url in self.url_to_code:
            code = self.url_to_code[long_url]
        else:
            code = str(self.counter)
            self.counter += 1
            self.url_to_code[long_url] = code
            self.code_to_url[code] = long_url
        return PREFIX + code

    def decode(self, short_url):
        code = short_url.rsplit('/', 1)[-1]
        return self.code_to_url[code]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 3, 2: 5, 3: 9, 4: 10, 5: 12, 6: 13, 7: 15, 8: 17, 9: 19, 10: 20, 11: 21 }
