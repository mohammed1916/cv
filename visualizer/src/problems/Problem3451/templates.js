// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a regular-expression check on each text value, then a count of the invalid ones.

const SIMILAR = [
  { number: 468, title: 'Validate IP Address', relation: 'similar_to', pattern: 'split an IPv4 string into octets and check each one' },
  { number: 93, title: 'Restore IP Addresses', relation: 'similar_to', pattern: 'octet checks with no leading zero and a 255 limit' },
];

const CODE = `import re
from collections import Counter

OCTET = re.compile(r"^(0|[1-9][0-9]{0,2})$")

def is_valid_ipv4(ip):
    parts = ip.split(".")
    if len(parts) != 4:
        return False
    return all(OCTET.match(p) and int(p) <= 255 for p in parts)

def invalid_ip_counts(rows):
    # rows: (ip_text,) with repeats; count invalid ips, most frequent first, then by ip
    counts = Counter(ip for ip in rows if not is_valid_ipv4(ip))
    return sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))
`;

export const template = {
  category: 'Database',
  pattern: 'Validate text, then count the failures',
  templateName: 'validate-then-count',
  title: 'Count invalid IPv4 addresses',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Octet rule', text: 'Change the octet check for leading zeros or the upper limit.' },
    { name: 'Sort order', text: 'Change the sort key to match the required output order.' },
    { name: 'Format', text: 'Add a check for another address format when one is needed.' },
  ],
  patterns: [
    { name: 'Check each part', text: 'The address is valid only when every octet passes.' },
    { name: 'Count then sort', text: 'Counts are gathered first, then ordered for output.' },
  ],
};
