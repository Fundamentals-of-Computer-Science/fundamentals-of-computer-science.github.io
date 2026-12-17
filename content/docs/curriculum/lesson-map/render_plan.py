"""Render instructor-review documents from planning-data.json. No book or beta writes."""
from pathlib import Path
import json
HERE=Path(__file__).resolve().parent
D=json.loads((HERE/'planning-data.json').read_text())
G=D['groupings']; BY={g['id']:g for g in G}
CH={0:'Orientation',1:'Booleans',2:'Integers and doubles',3:'Arrays',4:'Classes and linked lists'}
def clean(v):return str(v).replace('|','\\|').replace('\n',' ')
def link(id):return f"[{id}](chapter-{BY[id]['chapter']}.md#{id})"
def srclink(s):return f"[{s['source']}:{s['start']}](../../../{s['source']})"
def write(name,title,lines):
 (HERE/name).write_text('\n'.join(['---',f'title: {title}','draft: true','---','',f'# {title}','']+lines)+'\n')
intro=[
 'This is a proposed structure for discussion, organized by the current book’s datatypes and recurring programming strands. There is **no target number of lessons or sections**. A named grouping may become a lesson, an act within a lesson, or a practice/reference family after review.',
 '',
 'Each grouping starts from useful work: a central problem class, concepts and methods it needs, one guiding example, two written-reference seeds and two independent-exercise seeds. A short quiz targets the new reasoning. The five seeds test whether a grouping is coherent; they do not replace or cap the original exercise bank.',
 '',
 'The current source and existing beta remain intact. The older compressed map, historical ADR and approved gates are unchanged. This proposal does not inherit their three-lessons-per-chapter cap, relocate structs out of the early chapters, or silently make generics optional.',
 '',
 'Planning snapshot: 1 November 2026. Task: TASK-70.1. Lesson IDs are stable proposal references, not routes, production fixtures or approved lesson numbers.',
 '',
 '## Read the package','',
 '- [Pacing and preservation review](review.md): pressure points, merge/split possibilities, deliberate returns and source corrections.',
 '- [Source coverage ledger](source-coverage.md): exact source ranges and the candidate responsible for retaining them.',
 '- [Structured planning data](planning-data.json): concepts, methods, prerequisites, problem seeds and coverage mappings.',
 '- [Original detailed book inventory](../current-book-outline.md): the preceding source decomposition.',
 '',
 '## How to read a grouping','',
 '**Teach** identifies the new learning demand. **Revisit** identifies knowledge already established. **Supplied** says which code/tools can be used without claiming the student constructed them. **Independent evidence** identifies what the student must produce. Prerequisites name actual entry requirements; the display order retains the source’s datatype/strand progression without pretending every earlier lesson is a logical prerequisite.',
 '',
 'Use the boundary question to reshape the proposal. A new setting alone normally supplies an exercise. A different storage mechanism, invariant, output/mutation contract or construction responsibility may justify another explanation. Do not use equal table size or a fixed chapter quota to settle that decision.',
 ''
]
for c in CH:
 intro += [f'## {CH[c]}','',f'[Open detailed groupings](chapter-{c}.md)','', '| Candidate grouping | Strand | Main new demand | Boundary pressure |','| --- | --- | --- | --- |']
 for g in G:
  if g['chapter']==c:intro.append(f"| {link(g['id'])} — {clean(g['title'])} | {g['strand']} | {clean('; '.join(g['teach'][:3]))} | {g['load']} |")
 intro += ['']
intro += ['## Preservation rule','',
 'All original source ranges remain retained in this proposal, including named examples, definitions, translation tasks, diagrams, review questions and complete programs. Unselected source problems stay attached to a named grouping as a reference/practice bank. Any later move to enrichment, deferral or omission must identify the exact item and reason; it is not implied by a merge or a shorter worked example.',
 '',
 'The corrected index contains **406 headings across 26 files**. The earlier 403-heading index missed three Chapter 2 review headings because of a nested Markdown code fence. Their text was always present in the original source; the new ledger names and maps them explicitly.',
 '',
 'Every source line is assigned to a nonoverlapping range. This is a retention/destination check, **not proof of sufficient teaching or assessment**. Before prose is written, each selected lesson still needs its procedure/subgoal blueprint, exact task contracts, item-level exercise assignment and checked answers. See the [review](review.md) for the current limits.',
 '',
 '## Working with these files','',
 'Edit `planning-data.json` to revise groupings or range destinations, then run `python3 docs/curriculum/lesson-map/render_plan.py` from the content directory. Run `python3 docs/curriculum/lesson-map/validate_plan.py` to check links, references, coverage and preservation. Generated Markdown is a readable projection of the planning data. Source line references belong to the recorded hashes and must be refreshed if the book changes.'
]
write('README.md','Proposed lesson structure and source preservation',intro)
for c in CH:
 lines=['[Back to the map](README.md) · [Pacing and preservation review](review.md) · [Source ledger](source-coverage.md)','',
 'These are candidate boundaries, not a prescribed number of lessons. Problem seeds are proposed adaptations or combinations; exact original prompts remain in the linked source ranges. Each eventual blueprint must state domains, result behavior, mutation/preservation, supplied tools and construction requirements before its independent exercises are finalized.','']
 for g in [x for x in G if x['chapter']==c]:
  lines += [f"<a id=\"{g['id']}\"></a>",f"## {g['title']}",'',f"**Planning ID:** {g['id']} · **Strand:** {g['strand']} · **Load signal:** {g['load']}",'',
   '**Problem class:** '+g['problem_class'],'',
   '**Entry requirements:** '+(', '.join(link(i) for i in g['prerequisites']) if g['prerequisites'] else 'No programming knowledge assumed; orientation supplies the environment.'),'',
   '**Teach here:** '+ '; '.join(g['teach'])+'.','',
   '**Revisit:** '+('; '.join(g['revisit'])+'.' if g['revisit'] else 'None assumed.'),'',
   '**Methods and language tools:** '+g['tools']+'.','',
   '**Supplied tools and limits:** '+g['supplied'],'',
   '### Problem family','',
   '| Role | Proposed problem seed |','| --- | --- |']
  for seed in g['problems']:lines.append('| '+seed['role'].capitalize()+' | '+clean(seed['seed'])+' |')
  lines += ['', '**Quiz focus:** '+g['quiz'],'',
   '**Independent evidence:** '+g['independent_evidence'],'',
   '**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.','',
   '**Boundary and pacing question:** '+g['boundary_question'],'',
   '**Original material retained beyond the five seeds:** '+g['retained_source_material'],'',
   '### Source destinations','',
   'These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.','',
   '| Original source range | Material | Role here |','| --- | --- | --- |']
  refs=[s for s in D['coverage'] if g['id'] in [s['lead']]+s['also']]
  for s in refs:
   own='Lead retention destination' if s['lead']==g['id'] else 'Additional use or integration'
   flags='; correction: '+', '.join(s['issues']) if s['issues'] else ''
   lines.append(f"| {srclink(s)}–{s['end']} | {clean(s['heading'])} | {own}; {clean(s['role'])}{flags} |")
  groupissues=[i for i in D['source_issues'] if g['id'] in i['groups']]
  if groupissues:
   lines += ['', '**Resolve before authored examples or assessment:**','']
   for i in groupissues:lines.append(f"- **{i['id']}:** {i['finding']} {i['treatment']}")
  lines+=['']
 write(f'chapter-{c}.md',f'{CH[c]} candidate lesson groupings',lines)
ledger=['[Back to the map](README.md) · [Pacing and preservation review](review.md)','',
 'Every line of the current home page, chapter overviews and teaching pages is included in one range below. Each range includes all original prose, code, definitions, named examples, inline practices, answer reveals and diagrams until the next range. The source is retained unchanged. Navigation/frontmatter ranges preserve context and are not counted as newly taught concepts.','',
 'The **lead** is a retention responsibility, not a claim that every concept in the range is introduced there. Lesson cards distinguish new teaching from reuse. A review range may contain several independent prompts; its named destinations identify where to perform the later item-level assignment, not a claim that one exercise already assesses every prompt. No source item is marked omitted, deferred or optional by this proposal.','',
 'All five problem seeds on a lesson card are proposed selections/adaptations. Unselected original material remains in its attached bank. Before adopting the new book, map individual source problems to authored examples, references or exercises, and verify their answer contracts.','']
for source in D['source_files']:
 p=source['path'];ledger += [f'## {p}','',f"[Open original source](../../../{p}) · {source['line_count']} lines · SHA-256 `{source['sha256']}`",'',
 '| Lines | Source heading or context | Lead destination | Additional destinations | Retention role | Correction flag |','| --- | --- | --- | --- | --- | --- |']
 for s in [x for x in D['coverage'] if x['source']==p]:
  ledger.append(f"| {s['start']}–{s['end']} | {clean(s['heading'])} | {link(s['lead'])} | {', '.join(link(i) for i in s['also']) or '—'} | {clean(s['role'])} | {', '.join(s['issues']) or '—'} |")
 ledger+=['']
ledger += ['## Corrections to the earlier heading index','',
 'The following three headings are now explicitly indexed. They were previously absorbed into a neighboring source range by a parser that did not recognize a code fence beginning inside a numbered list. The original book text and earlier inventory files remain unchanged.','']
for x in D['metadata']['prior_index_corrections']:ledger.append(f"- [{x['path']}:{x['line']}](../../../{x['path']}): {x['title']}.")
write('source-coverage.md','Source coverage and retained problem bank',ledger)
review=['[Back to the map](README.md) · [Source ledger](source-coverage.md)','',
 'The central planning question is what useful problem family can support one clear construction, a diagnostic quiz, one or two written references, and independent work with meaningful variation. There is no lesson-count target. The datatype/strand sequence supplies continuity; it does not require equal lessons per chapter or one lesson per old section.','',
 '## Where to reshape the candidates','',
 '| Review action | Candidates | Reason |','| --- | --- | --- |']
for a,b,c in D['review']['priorities']:review.append(f'| {a} | {b} | {c} |')
review += ['',
 'Load signals are qualitative design judgments, not measured workload. Do not total the number of new terms or assume a fixed duration. At blueprint review, check whether students can learn the central procedure from the proposed example, whether the references introduce a second unprepared procedure, and whether the independent task actually requires the target reasoning.','',
 '## Deliberate returns across datatypes','',
 '| Thread | Proposed sequence | What changes on the return |','| --- | --- | --- |']
for row in D['review']['braids']:review.append('| '+' | '.join(clean(x) for x in row)+' |')
review += ['',
 '## Guard against repeated teaching and missing construction','',
 '- Keep the same procedure label when only the setting changes. Use those changes in practice rather than automatically adding another lesson.',
 '- When storage or a contract changes, name that change: scalar copying versus aliasing, index progress versus Next progress, mutation versus new storage, first match versus best value, element type versus result type.',
 '- A supplied helper may appear before students construct it. Record its contract and role. Such a call does not satisfy the later independent construction objective.',
 '- Use familiar examples selectively. The same Door can support state, rules, methods and fields; each appearance must identify a new question and the explanation it can now omit.',
 '- Preserve the source’s distinct selection-sort and insertion-sort procedures, recursive versus iterative work, copy/reference problems, higher-order implementations and uses, and generic type reasoning. Similar syntax alone is not grounds to consolidate them.',
 '',
 '## Source corrections that preserve the learning objective','',
 'Retain the problem or concept while correcting the faulty premise or missing contract. These flags identify required blueprint work; they are not permission to delete the material.','',
 '| Flag and source | Finding | Proposed treatment |','| --- | --- | --- |']
for i in D['source_issues']:
 review.append(f"| **{i['id']}** — [{i['source']}:{i['start']}](../../../{i['source']}) | {clean(i['finding'])} | {clean(i['treatment'])} |")
review += ['',
 '## What preservation does and does not establish','',
 'The planning ledger retains all source ranges and makes each destination explicit. The protected-file baseline includes the current book, prior inventory, existing beta files and historical planning documents. Validation compares those exact bytes and verifies all destinations and prerequisites.','',
 'The old 403-heading count is corrected to 406, with three newly indexed review headings in Chapter 2. No source was removed. This demonstrates why heading counts alone are insufficient: a source range can contain multiple important problems, including ones with no heading of their own.','',
 'Definitions, translation patterns, truth tables, reduction steps, state/iteration tables, memory diagrams, comparison questions, diagnostic bugs and full programs remain part of the source bank. They are not all interchangeable with code-writing exercises. Preserve the form when it supplies distinct evidence.','',
 'Labs, quizzes, projects, the older archived FunCS tree and the separate draft current tree are not comprehensively remapped here. Existing artifacts remain intact; this package covers the current book linked from the home page. A later assessment alignment pass should connect the adjacent material without presenting supplied tools as student constructions.','',
 '## Next review','',D['review']['next_pass'],'',
 'Review the original examples alongside their proposed destination before making any omission or deferral. For each accepted grouping, the next artifact is a blueprint with explicit subgoals, decisions, misconceptions, exact problem contracts, assessment evidence and the item-level source dispositions. No student prose or fixture implementation is started by this package.','',
 '## Current limits','',D['review']['limits']]
write('review.md','Pacing redundancy and preservation review',review)
print('Rendered overview, five chapter maps, source ledger and review.')
