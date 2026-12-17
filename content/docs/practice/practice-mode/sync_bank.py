#!/usr/bin/env python3
"""
sync_bank.py: rebuild the practice site's problem bank from the doc.

Standalone Markdown owns statements. contracts.json owns checks and structured constraints.
Export the rewritten tabs, Restriction variants, and Tools and roles as Markdown.
Run this script with the exports directory and the practice page's data directory.

What it reads from each tab:
  ### <id> <Name>        a problem. Leaf ids look like 2.2-A, composite ids like C4, and a
                          restriction variant adds a tag after a slash: 2.1-B/rec, 3.1-B/inplace.
  paragraphs / "- " items the student statement (inline `code` is kept)
  ```latex blocks        math shown to students (piecewise definitions)
  the LAST code block     the examples
  "> Instructor note:"    legacy check labels trigger validation against structured contracts
  "| Problem | Leaves |"  table under a Composites heading: the plans each composite combines
  "| Variant | Restriction | Instructor note |"  restriction-only variants, built from their
                           original with the row's Restriction line in place of the original's
  "Needs: ..."             in an instructor note: the roles that problem needs, overriding its plan's
  "Restriction: ..."       keep the student-facing wording aligned with the contract
  The "Tools and roles" tab: the roles, which tools fill which roles, and what each plan needs

The generated problems.json and tools.json are loaded by Practice Mode.
The bank-ids.json lock preserves progress positions: new IDs are appended and
removed entries keep their slots. Tool positions in share links are append-only.

Validation runs before any files are written.
"""
import argparse
import glob
import json
import os
import re
from pathlib import Path

LEAVES = ("1.0 1.1 1.2a 1.2b 1.3a 1.3b 1.3c 1.4a 1.4b 1.5 1.6 12.1 12.2 2.1 2.2 2.3 2.4 2.5 2.6 2.7 "
          "3.1 3.2 3.3 3.4 4.1 4.2 4.3 4.4 4.5 5.1 5.2 5.3 5.4 5.5 7.1 7.2 7.3 11.1 11.2 6.1 6.2 6.3 6.4 "
          "8.1 8.2 8.3 9.1 9.2 9.3 10.1 10.2 10.3 10.4 14.1 14.2 14.3 14.4 14.5 14.6 "
          "15.1 15.2 15.3 15.4 15.5 15.6 15.7 13.1 13.2 13.3 13.4 13.5 16.1 16.2 "
          "17.1 17.2 17.3 17.4 17.5 17.6 17.7").split()
# which branches a composite's letter belongs to, so its own branch's plan comes first
GROUP = {'K': ['1.'], 'C': ['2.'], 'N': ['3.', '4.', '5.'], 'Q': ['6.', '7.', '10.', '11.'],
         'R': ['8.', '9.', '12.', '16.'], 'P': ['13.', '14.'], 'L': ['15.'], 'M': ['17.']}
SKIP_H2 = ('What changed', 'Notation for students', 'Predict')
# the tag after the slash in a variant's id, as students see it
TAGS = {'rec': 'recursion', 'loop': 'a loop', 'foreach': 'foreach', 'while': 'while loop', 'dowhile': 'do-while',
        'inplace': 'in place', 'new': 'new copy', 'hof': 'Map, Filter, Fold'}

def codes_in(text):
    out = []
    for m in re.finditer(r'(?<![\d.])(\d{1,2}\.\d[a-c]?)(?:-[A-C])?(?![\d])', text):
        c = m.group(1)
        if c in LEAVES and c not in out:
            out.append(c)
    return out

def split_tests(s):
    parts, depth, cur = [], 0, ''
    for i, ch in enumerate(s):
        depth += ch in '{[(' ; depth -= ch in '}])'
        if ch == ',' and depth == 0 and '->' in cur and s[i + 1:i + 2] == ' ':
            parts.append(cur.strip()); cur = ''; continue
        cur += ch
    if cur.strip(): parts.append(cur.strip())
    return parts

def hidden_tests(note):
    out = []
    for m in re.finditer(r'Hidden tests?:\s*(.+?)(?:\.(?=\s+[A-Z])|\.\s*$|$)', note):
        out += [t.replace('`', '').replace(' -> ', '   →   ').replace('->', '→') for t in split_tests(m.group(1))]
    return '\n'.join(out)

def csharp_refs(text):
    r = []
    if 'ReadLine' in text or 'Console' in text: r.append('readline')
    if 'TryParse' in text: r.append('tryparse')
    if 'Array.Sort' in text: r.append('sort')
    if '=>' in text: r.append('lambda')
    if ' % ' in text or 'remainder' in text or '\\bmod' in text: r.append('mod')
    if 'property' in text.lower() or 'read-only' in text: r.append('props')
    return r

def parse_tab(md, fname):
    lines = md.split('\n'); i = 0
    probs, h2, cur, comp_leaves, vrows = [], None, None, {}, []
    leaves_col = None
    variant_table = False
    skipping = True   # nothing before the first ## heading is a problem
    def flush_para(buf):
        if buf and cur is not None:
            cur['blocks'].append(['p', ' '.join(buf).strip().replace('``', '')])
    para = []
    while i < len(lines):
        ln = lines[i]
        if ln.startswith('```'):
            flush_para(para); para = []
            lang = ln[3:].strip(); body = []; i += 1
            while i < len(lines) and not lines[i].startswith('```'):
                body.append(lines[i]); i += 1
            if cur is not None and not skipping:
                cur['blocks'].append(['math' if lang == 'latex' else 'code', '\n'.join(body)])
            i += 1; continue
        if ln.startswith('## '):
            flush_para(para); para = []
            h2 = ln[3:].strip(); cur = None; variant_table = False
            skipping = h2.startswith(SKIP_H2)
        elif ln.startswith('### '):
            flush_para(para); para = []
            pid, _, name = ln[4:].strip().partition(' ')
            cur = None
            if not skipping:
                cur = {'id': pid, 'name': name, 'blocks': [], 'note': '', 'file': fname}
                probs.append(cur)
        elif ln.startswith('#'):
            flush_para(para); para = []
        elif ln.startswith('|'):
            flush_para(para); para = []
            cells = cells_of(ln)
            if re.match(r'^\|\s*-', ln): pass
            elif cells and cells[0] == 'Variant':
                variant_table = True; leaves_col = None      # "| Variant | Restriction | Instructor note |"
            elif variant_table and '/' in cells[0]:
                vrows.append({'id': cells[0], 'restriction': cells[1] if len(cells) > 1 else '',
                              'note': cells[2] if len(cells) > 2 else '', 'file': fname})
            elif cells and cells[0] == 'Problem':
                leaves_col = cells.index('Leaves') if 'Leaves' in cells else None   # only "| Problem | Leaves |" tables count
            elif leaves_col is not None and len(cells) > leaves_col and re.match(r'^[A-Z]\d+\b', cells[0]):
                comp_leaves[cells[0].split()[0]] = cells[leaves_col]
        elif ln.startswith('> '):
            flush_para(para); para = []
            if cur is not None: cur['note'] += ln[2:] + ' '
        elif ln.startswith('- '):
            flush_para(para); para = []
            if cur is not None and not skipping: cur['blocks'].append(['li', ln[2:].strip().replace('``', '')])
        elif ln.strip() == '':
            flush_para(para); para = []
        else:
            if cur is not None and not skipping: para.append(ln.strip())
        i += 1
    flush_para(para)
    return probs, comp_leaves, vrows

def cells_of(line):
    return [c.strip().replace('\\|', '|') for c in re.split(r'(?<!\\)\|', line.strip().strip('|'))]

def parse_tools(md):
    """The "Tools and roles" tab: its Roles, Tools and Plans tables."""
    roles, tools, plans, section, header = [], [], {}, None, None
    for ln in md.split('\n'):
        if ln.startswith('## '):
            section, header = ln[3:].strip(), None; continue
        if not ln.startswith('|') or re.match(r'^\|\s*-', ln): continue
        cells = cells_of(ln)
        if header is None: header = cells; continue
        row = dict(zip(header, cells))
        if section == 'Roles': roles.append([row['Key'], row['Role'], row.get('What the solution has to do', '')])
        elif section == 'Tools':
            tools.append([row['Key'], row['Tool'], [r.strip() for r in row['Roles'].split(',') if r.strip()], row.get('How it fills them', '')])
        elif section == 'Plans':
            plans[row['Plan']] = [] if row['Needs'].strip() == 'none' else [r.strip() for r in row['Needs'].split('&') if r.strip()]
    return roles, tools, plans

LOOPS = ['for', 'while', 'dowhile', 'foreach']
def pins_of(stmt):
    """Tools a Restriction line requires: a list of groups; each group is satisfied by any one of its tools."""
    groups = []
    for kind, text in stmt:
        if kind != 'p' or not text.startswith('Restriction:'): continue
        raw = text[len('Restriction:'):].replace('`', '')
        found_hof = ['lambda'] if 'ForEach' in raw else None      # the higher-order ForEach, not a foreach loop
        t = raw.replace('ForEach', '').lower()
        t = re.split(r"\bnot\b|\bno\b|don't|\bwithout\b", t)[0]
        found = []
        if 'recursion' in t: found.append(['recursion'])
        if 'do-while' in t: found.append(['dowhile'])
        elif 'while loop' in t or 'use a while' in t: found.append(['while'])
        if 'foreach' in t: found.append(['foreach'])
        if re.search(r'\bfor loop', t): found.append(['for'])
        if re.search(r'\ba loop\b', t) and not any(g[0] in LOOPS for g in found): found.append(LOOPS)
        for k in ('map', 'filter', 'fold', 'switch'):
            if re.search(r'\b' + k + r'\b', t): found.append([k])
        if re.search(r'\bif statements?\b', t): found.append(['if'])
        if '&&' in t or '||' in t: found.append(['logic'])
        if found_hof: found.append(found_hof)
        groups += found
    return groups

def build(folder):
    probs, comp, variant_rows = [], {}, []
    tools_meta = None
    for f in sorted(glob.glob(os.path.join(folder, '*.md'))):
        if Path(f).name in {'00-overview.md', '01-question-writing-guidelines.md'}:
            continue
        text = Path(f).read_text(encoding='utf-8')
        if text.lstrip().startswith('# Tools and roles'):
            tools_meta = parse_tools(text); continue
        p, c, v = parse_tab(text, os.path.basename(f))
        probs += p; comp.update(c); variant_rows += v
    errors, bank = [], {}
    if tools_meta is None:
        errors.append('No "Tools and roles" tab among the exports.'); return {}, errors, None
    roles, tools, plan_needs = tools_meta
    role_keys = {r[0] for r in roles}
    for t in tools:
        for r in t[2]:
            if r not in role_keys: errors.append(f'Tool {t[0]}: unknown role {r}')
    for pl, needs in plan_needs.items():
        for r in needs:
            if r not in role_keys: errors.append(f'Plan {pl}: unknown role {r}')
    for p in probs:
        blocks = p['blocks']
        code_ix = [k for k, b in enumerate(blocks) if b[0] == 'code']
        if not code_ix:
            errors.append(f"{p['id']} {p['name']} ({p['file']}): no examples"); continue
        ex = blocks[code_ix[-1]][1]
        stmt = [b for k, b in enumerate(blocks) if k != code_ix[-1]]
        pid = p['id']
        base, _, tag = pid.partition('/')          # restriction variants: 2.1-B/rec is a variant of 2.1-B
        if re.match(r'\d', base):
            leaf = base.rsplit('-', 1)[0]
            if leaf not in LEAVES: errors.append(f'{pid}: unknown plan {leaf}'); continue
            plans, where = [leaf], ('Variant ' if tag else 'Leaf ') + pid
        else:
            cell = comp.get(base, '')
            plans = codes_in(cell)
            if not plans:
                errors.append(f"{pid} {p['name']}: no plans in a '| Problem | Leaves |' table"); continue
            own = [c for c in plans if any(c.startswith(g) for g in GROUP.get(pid[0], []))]
            plans = own + [c for c in plans if c not in own]
            where = ('Composite variant ' if tag else 'Composite ') + pid
        if pid in bank: errors.append(f'{pid}: id used twice'); continue
        text = ' '.join(b[1] for b in stmt) + ' ' + ex
        m = re.search(r'Needs:\s*([a-z &]+)', p['note'])
        if m: needs = [r.strip() for r in m.group(1).split('&') if r.strip()]
        else:
            needs = []
            for pl in plans:
                if pl not in plan_needs: errors.append(f'{pid}: plan {pl} has no row in the Plans table'); break
                needs += [r for r in plan_needs[pl] if r not in needs]
        bank[pid] = [where, p['name'], stmt, ex, pid, TAGS.get(tag, tag), plans, needs, csharp_refs(text), hidden_tests(p['note']), pins_of(stmt)]
    # restriction-only variants: built from the original, with the row's Restriction line in place of the original's
    for row in variant_rows:
        vid = row['id']; base, _, tag = vid.partition('/')
        if vid in bank: errors.append(f'{vid}: id used twice'); continue
        if base not in bank: errors.append(f'{vid}: no original {base} to build it from'); continue
        o = bank[base]
        stmt = [b for b in o[2] if not (b[0] == 'p' and b[1].startswith('Restriction:'))] + [['p', 'Restriction: ' + row['restriction'].strip()]]
        m = re.search(r'Needs:\s*([a-z &]+)', row['note'])
        needs = [r.strip() for r in m.group(1).split('&') if r.strip()] if m else list(o[7])
        where = ('Composite variant ' if o[0].startswith('Composite') else 'Variant ') + vid
        bank[vid] = [where, o[1], stmt, o[3], vid, TAGS.get(tag, tag), list(o[6]), needs, o[8], hidden_tests(row['note']), pins_of(stmt)]
    return bank, errors, {'roles': roles, 'tools': tools}

def keyed(index, e):
    """One bank entry with named fields. See data/SCHEMA.md."""
    if e is None:
        return {'index': index, 'removed': True}
    where, name, blocks, examples, pid, tag, plans, needs, refs, extra, pins = e
    return {'index': index, 'id': pid, 'base': pid.split('/')[0], 'variant': tag or None,
            'kind': 'composite' if where.startswith('Composite') else 'leaf',
            'isVariant': '/' in pid, 'where': where, 'name': name,
            'statement': [{'kind': k, 'text': t} for k, t in blocks], 'examples': examples,
            'plans': plans, 'needs': needs, 'refs': refs,
            'extraChecks': extra or None, 'pins': pins}

def apply_contracts(problems, contracts, tools):
    """Compile structured constraints and checks into legacy student fields."""
    by_id = {p['id']: p for p in problems if not p.get('removed')}
    errors, visiting, visited = [], set(), set()

    def visit(pid):
        if pid in visiting:
            errors.append(f'{pid}: cyclic prerequisite')
            return
        if pid in visited:
            return
        if pid not in by_id:
            errors.append(f'{pid}: missing problem or prerequisite')
            return
        visiting.add(pid)
        for ref in contracts.get(pid, {}).get('requires', []):
            visit(ref)
        visiting.remove(pid)
        visited.add(pid)

    for pid in contracts:
        visit(pid)
    for pid, card in by_id.items():
        contract = contracts.get(pid, {})
        if contract.get('requires'):
            card['requires'] = contract['requires']
        if contract.get('primary'):
            if contract['primary'] not in card['plans']:
                errors.append(f'{pid}: target must be a plan on this problem')
            card['primary'] = contract['primary']
        if any(re.search(r'\b(?:\d+\.\d+[a-z]?-[A-Z]|[A-Z]\d+)\b', b['text'])
               for b in card['statement'] if b['kind'] == 'p'):
            errors.append(f'{pid}: expand the referenced exercise for independent practice')
        rules = contract.get('constraints', {})
        if any(b['text'].startswith(('Restriction:', 'Structure:')) for b in card['statement']) and not rules:
            errors.append(f'{pid}: add explicit constraints to contracts.json')
        if rules:
            groups, forbidden = rules.get('requireAny', []), set(rules.get('forbid', []))
            if forbidden - tools or any(not set(g) - forbidden or set(g) - tools for g in groups):
                errors.append(f'{pid}: impossible or unknown tool constraint')
            card['pins'] = [[t for t in group if t not in forbidden] for group in groups]
            if forbidden:
                card['forbid'] = sorted(forbidden)
        checks = contract.get('checks', [])
        if card['extraChecks'] and not checks:
            errors.append(f'{pid}: move held-back checks into contracts.json')
        rendered = []
        for case in checks:
            if case.get('inspect'):
                rendered.append(case['inspect'])
            elif case.get('input') and case.get('expected'):
                rendered.append(case['input'] + '   →   ' + case['expected'] +
                                (' · ' + case['effect'] if case.get('effect') else ''))
            else:
                errors.append(f'{pid}: give a check its input and expected value or inspection rule')
        if rules.get('inspect') or rules.get('structure') or rules.get('algorithm'):
            rendered.append('Check your code against the stated requirements.\n' +
                            ' '.join([rules.get('structure', ''), rules.get('inspect') or rules.get('algorithm', '')]).strip().replace(chr(96), ''))
        card['extraChecks'] = '\n'.join(rendered) or None
    return errors

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('exports', type=Path, help='directory with the Markdown tabs')
    parser.add_argument('output', type=Path, help='practice data directory')
    parser.add_argument('--ids', type=Path, default=Path(__file__).with_name('bank-ids.json'),
                        help='path to the append-only problem ID lock')
    parser.add_argument('--contracts', type=Path, default=Path(__file__).with_name('contracts.json'))
    parser.add_argument('--allow-removals', action='store_true')
    args = parser.parse_args()

    bank, errors, meta = build(args.exports)
    if not bank and not errors:
        errors.append('No problems found in the exported tabs.')
    if not errors:
        roles = {role[0] for role in meta['roles']}
        tool_keys = [tool[0] for tool in meta['tools']]
        if len(set(tool_keys)) != len(tool_keys):
            errors.append('A tool ID is used more than once.')
        for pid, entry in bank.items():
            if not entry[3].strip():
                errors.append(f'{pid}: examples are empty.')
            for role in entry[7]:
                if role not in roles:
                    errors.append(f'{pid}: unknown role {role}.')
        published_tools = args.output / 'tools.json'
        if published_tools.exists():
            previous = json.loads(published_tools.read_text(encoding='utf-8'))
            previous_keys = [tool[0] for tool in previous['tools']]
            if tool_keys[:len(previous_keys)] != previous_keys:
                errors.append('The Tools table must preserve existing tool positions.')

    order = json.loads(args.ids.read_text(encoding='utf-8'))
    if len(set(order)) != len(order):
        errors.append('A problem ID is used more than once in the lock file.')
    if errors:
        parser.exit(2, 'Nothing written. Fix these in the authoring data first:\n' +
                    '\n'.join(f'  - {error}' for error in errors) + '\n')

    new = [pid for pid in bank if pid not in order]
    order.extend(new)
    gone = [pid for pid in order if pid not in bank]
    problems = [keyed(index, bank.get(pid)) for index, pid in enumerate(order)]

    existing = args.output / 'problems.json'
    previous_slots = json.loads(existing.read_text(encoding='utf-8')) if existing.exists() else []
    for i, slot in enumerate(previous_slots):
        if i >= len(order) or slot.get('index') != i or (not slot.get('removed') and slot.get('id') != order[i]):
            parser.exit(2, f'Existing slot {i} does not match the ID lock. Nothing written.\n')
    missing = [p['index'] for p in problems if p.get('removed')
               and (p['index'] >= len(previous_slots) or not previous_slots[p['index']].get('removed'))]
    if missing and not args.allow_removals:
        parser.exit(2, f'Unexpected missing IDs: {[order[i] for i in missing]}. Confirm intentional tombstones with --allow-removals.\n')
    contracts = json.loads(args.contracts.read_text(encoding='utf-8'))
    errors = apply_contracts(problems, contracts, set(tool_keys))
    if errors:
        parser.exit(2, 'Nothing written.\n' + '\n'.join(errors) + '\n')
    args.output.mkdir(parents=True, exist_ok=True)
    args.ids.write_text(json.dumps(order, indent=0), encoding='utf-8')
    (args.output / 'problems.json').write_text(json.dumps(problems, ensure_ascii=False, indent=1), encoding='utf-8')
    (args.output / 'tools.json').write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding='utf-8')

    print(f'{len(bank)} problems synced. New: {len(new)}. Removed (slots kept): {len(gone)}.')
    for pid in new[:20]:
        print('  + ' + pid)
    for pid in gone[:20]:
        print('  - ' + pid)


if __name__ == '__main__':
    main()
