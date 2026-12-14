# In-place migration for bespoke folders: swaps StepModeWorkspace for GuidedProblemWorkspace with a template import.
# Usage: python3 inplace.py <folder> <number>   (quote-agnostic; fails without writing when the pattern is not found)
import sys, re, os
folder, number = sys.argv[1], sys.argv[2]
p = os.path.join(folder, 'index.jsx')
s = open(p).read()
s, n1 = re.subn(r"import \w+ from ['\"]\.\./\.\./components/shared/(?:StepModeWorkspace|AlgorithmWorkspace)['\"];?\n?", "import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';\nimport { template } from './templates';\n", s, count=1)
s, n2 = re.subn(r"<(?:StepModeWorkspace|AlgorithmWorkspace)\b", "<GuidedProblemWorkspace template={template}", s)
assert n1 == 1 and n2 >= 1, (n1, n2)
assert 'StepModeWorkspace' not in s and '<AlgorithmWorkspace' not in s, 'leftover reference'
if not re.search(r"number:", s):
    s, n3 = re.subn(r"const definition = \{\n", "const definition = {\n  number: '%s',\n" % number, s, count=1)
    assert n3 == 1, 'no definition block'
open(p, 'w').write(s)
print('ok', folder)
