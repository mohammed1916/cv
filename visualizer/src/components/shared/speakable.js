// Turns on-screen trace notation into words for the browser voice.
// On screen we keep compact notation such as free[2] or [1, 6); spoken aloud,
// brackets, braces and operators become words ("free at index 2", "from 1 up to 6").
// `terms` lets a problem name its own tokens, e.g. [[/\bS(\d+)\b/g, 'server $1']].

const listWords = items => {
  const parts = items.map(item => item.trim()).filter(Boolean);
  if (!parts.length) return 'nothing';
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`;
};

export function speakable(text, terms = []) {
  if (text == null) return '';
  let s = String(text);
  for (const [pattern, replacement] of terms) s = s.replace(pattern, replacement);
  s = s
    // Half-open interval [a, b) -> from a up to b.
    .replace(/\[\s*([^[\]()]+?)\s*,\s*([^[\]()]+?)\s*\)/g, 'from $1 up to $2')
    // Indexing name[i] -> name at index i (also name[i][j]).
    .replace(/([A-Za-z_][\w.]*)\[([^[\]]+)\]\[([^[\]]+)\]/g, '$1 at row $2, column $3')
    .replace(/([A-Za-z_][\w.]*)\[([^[\]]+)\]/g, '$1 at index $2')
    // Lists [a, b, c] -> a, b and c; [] -> nothing.
    .replace(/\[\s*\]/g, 'nothing')
    .replace(/\[([^[\]]*)\]/g, (_, body) => listWords(body.split(',')))
    // Tuples (a, b) -> a with b; plain parenthetical asides keep their words.
    .replace(/\(\s*([^(),]+?)\s*,\s*([^(),]+?)\s*\)/g, '$1 with $2')
    .replace(/[(){}]/g, ' ')
    // Operators and arrows.
    .replace(/\s*(≤|<=)\s*/g, ' is at most ')
    .replace(/\s*(≥|>=)\s*/g, ' is at least ')
    .replace(/\s*(≠|!==|!=)\s*/g, ' is not ')
    .replace(/\s*(===|==)\s*/g, ' equals ')
    .replace(/\s*(→|->|=>)\s*/g, ' to ')
    .replace(/\s*\+=\s*/g, ' increases by ')
    .replace(/\s*-=\s*/g, ' decreases by ')
    .replace(/\s+<\s+/g, ' is less than ')
    .replace(/\s+>\s+/g, ' is greater than ')
    .replace(/\s*=\s*/g, ' equals ')
    .replace(/(\w)\s*\+\s*(\w)/g, '$1 plus $2')
    .replace(/(\d)\s*[-−]\s*(\d)/g, '$1 minus $2')
    .replace(/\s*[×*]\s*/g, ' times ')
    .replace(/\bmod\b|\s%\s/g, ' modulo ')
    .replace(/&&/g, ' and ').replace(/\|\|/g, ' or ')
    .replace(/∞|\bInfinity\b/g, 'infinity')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s*;\s*/g, ', ')
    // snake_case and camelCase identifiers read as words.
    .replace(/([a-z])_([a-z])/g, '$1 $2')
    .replace(/\s+([,.?!:])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return s;
}
