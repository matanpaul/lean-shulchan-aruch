"""After building the site, compare every Boolean input to compiled Lean clauses.

Run from the repository root after lake build ShulchanAruch.Consistency.Experiments.
"""
import json
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'tools'))

from compare_data import export
from consistency import matches, valuations
from details import q


def read_data(name):
    text = (HERE / 'dist' / 'data' / f'{name}.js').read_text()
    return json.loads(text.split('=', 1)[1].rstrip(';\n'))


def check():
    pairs = export({'oc': read_data('oc')})
    published = read_data('meta').get('comparisons')
    if published is not None:
        assert published == pairs, 'Rebuild stale comparison data'
    assert len(pairs) == len({pair['id'] for pair in pairs}) == 43
    assert sum(pair['remaining'] for pair in pairs) == 27
    src = ['''import ShulchanAruch.Consistency.Experiments
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail
open ShulchanAruch.Consistency.Commentary
private def checkPair (base variant : List Clause) (ns : List Nat) (keys : List String) : String := Id.run do
  let mut answers := ""
  for mask in [:2^keys.length] do
    let fs : Facts := keys.zipIdx.map fun (key, i) =>
      (key, if mask.testBit i then Value.yes else Value.no)
    for clauses in [base, variant] do
      for n in ns do
        let some c := clauses[n-1]? | return "row missing"
        answers := answers ++ (match c.assess fs with
          | .supported => "1"
          | .excluded => "0"
          | _ => "?")
  return answers
''']
    expected = []
    for case in pairs:
        s, k = case['s'], case['k']
        labels = list(case['labels'])
        assert not case['avoid'], 'Update this test if future comparisons have constraints'
        old = [r['when'] for r in case['rows']]
        new = ['+'.join(filter(None, [r['when'], r['added']])) for r in case['rows']]
        for example in case['states']:
            fs = example['facts']
            assert set(labels) == set(fs)
            assert [matches(g, fs) for g in old] == example['before']
            assert [matches(g, fs) for g in new] == example['after']
        assert len(list(valuations(new))) == 2**len(labels)
        values = []
        for n in range(2**len(labels)):
            fs = {key: bool(n & (1 << j)) for j, key in enumerate(labels)}
            values.extend('1' if matches(g, fs) else '0' for g in old+new)
        expected.append(''.join(values))
        keys = ','.join(map(q, labels))
        src.append(f'#eval checkPair oc{s:03}_{k} variant{s:03}_{k} {case["pair"]} [{keys}]')
    result = subprocess.run(['lake', 'env', 'lean', '--stdin'], cwd=HERE.parent, text=True,
                            input='\n'.join(src)+'\n', stdout=subprocess.PIPE)
    if result.returncode:
        raise SystemExit(result.stdout[:2000])
    lines = result.stdout.strip().splitlines()
    assert len(lines) == len(pairs), result.stdout[:1000]
    for pair, line, truth in zip(pairs, lines, expected):
        assert json.loads(line) == truth, pair['id']
    print(sum(map(len, expected)) // 4, 'Boolean inputs verified against Lean')


if __name__ == '__main__':
    check()
