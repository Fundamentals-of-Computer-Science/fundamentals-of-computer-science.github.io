"""Check the proposed curriculum package without changing book or beta source."""
from pathlib import Path
from collections import Counter
import hashlib,json,re
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[2]
d=json.loads((HERE/'planning-data.json').read_text())
errors=[]
def require(ok,msg):
 if not ok:errors.append(msg)
gs=d['groupings']; ids=[g['id'] for g in gs]; pos={x:i for i,x in enumerate(ids)}
require(len(ids)==len(set(ids)),'Duplicate grouping IDs')
roles=['guiding','written reference','written reference','independent exercise','independent exercise']
for g in gs:
 require([p['role'] for p in g['problems']]==roles,f"Wrong problem roles: {g['id']}")
 require(all(p['seed'].strip() for p in g['problems']),f"Empty problem seed: {g['id']}")
 for field in ['teach','tools','supplied','problem_class','quiz','independent_evidence','boundary_question','retained_source_material']:
  require(bool(g.get(field)),f"Missing {field}: {g['id']}")
 for dep in g['prerequisites']:
  require(dep in pos,f"Unknown prerequisite: {dep}")
  if dep in pos:require(pos[dep]<pos[g['id']],f"Forward/cyclic prerequisite {g['id']} -> {dep}")
 require(any(g['id'] in [s['lead']]+s['also'] for s in d['coverage']),f"No source destination: {g['id']}")
order={0:['Orientation'],1:['Data and memory','Computation','Control flow','Methods','Custom types'],2:['Data and memory','Computation','Control flow','Methods','Custom types'],3:['Data and memory','Basic computation','Problem solving','Methods','Complex data'],4:['Data and memory','Basic computation','Problem solving','Higher-order methods','Generics']}
for c,strands in order.items():
 seq=[strands.index(g['strand']) for g in gs if g['chapter']==c]
 require(seq==sorted(seq),f'Strand order changed: chapter {c}')
source_paths=[s['path'] for s in d['source_files']]
require(len(source_paths)==len(set(source_paths)),'Duplicate source records')
require(len(d['coverage'])==len({s['id'] for s in d['coverage']}),'Duplicate segment IDs')
source_changes=[]
for src in d['source_files']:
 path=ROOT/src['path']; actual=hashlib.sha256(path.read_bytes()).hexdigest()
 if actual!=src['sha256']:source_changes.append(src['path'])
 require(actual==src['sha256'],f"Source hash drift: {src['path']}")
 require(len(path.read_text().splitlines())==src['line_count'],f"Line count drift: {src['path']}")
 rows=sorted((s for s in d['coverage'] if s['source']==src['path']),key=lambda s:s['start'])
 nxt=1
 for s in rows:
  require(s['start']==nxt,f"Gap/overlap in {src['path']} at {nxt}")
  require(s['end']>=s['start'],f"Empty range: {s['id']}")
  nxt=s['end']+1
 require(nxt==src['line_count']+1,f"Missing tail: {src['path']}")
 for h in src['headings']:require(h['line'] in {s['start'] for s in rows},f"Missing heading boundary: {src['path']}:{h['line']}")
for s in d['coverage']:
 require(s['source'] in source_paths,f"Unknown source: {s['source']}")
 require(s['disposition']=='retain in proposal and original source bank',f"Unreviewed removal: {s['id']}")
 for target in [s['lead']]+s['also']:require(target in pos,f"Unknown destination: {target}")
 for issue in s['issues']:require(issue in {i['id'] for i in d['source_issues']},f'Unknown issue: {issue}')
for i in d['source_issues']:
 for target in i['groups']:require(target in pos,f'Unknown issue grouping: {target}')
 require(any(i['id'] in s['issues'] for s in d['coverage']),f"Unmapped issue: {i['id']}")
protected=json.loads((HERE/'preservation-baseline.json').read_text())
protected_changes=[p for p,h in protected.items() if not(ROOT/p).is_file() or hashlib.sha256((ROOT/p).read_bytes()).hexdigest()!=h]
require(not protected_changes,f'Protected-file changes: {protected_changes}')
links=0
for p in HERE.glob('*.md'):
 text=p.read_text()
 require(text.startswith('---\ntitle: ') and '\ndraft: true\n' in text,f'Unexpected frontmatter: {p.name}')
 for target in re.findall(r'\]\(([^)]+)\)',text):
  if '://' in target:continue
  links+=1
  file,_,anchor=target.partition('#');dest=(p.parent/file).resolve()
  require(dest.is_file(),f'Missing link {p.name} -> {target}')
  if anchor and dest.is_file():
   anchors=set(re.findall(r'<a id="([^"]+)"',dest.read_text()))
   require(anchor in anchors,f'Missing anchor {p.name} -> {target}')
report={'status':'PASS' if not errors else 'FAIL','date':d['metadata']['date'],'checks':{'candidate_groupings':len(gs),'source_files':len(source_paths),'source_headings':sum(len(s['headings']) for s in d['source_files']),'source_segments':len(d['coverage']),'source_lines':sum(s['line_count'] for s in d['source_files']),'problem_seeds':sum(len(g['problems']) for g in gs),'local_links':links,'protected_existing_files':len(protected),'source_hash_changes':source_changes,'protected_file_changes':protected_changes,'invalid_prerequisites':sum('prerequisite' in e for e in errors),'omitted_or_deferred_source_segments':sum(s['disposition']!='retain in proposal and original source bank' for s in d['coverage']),'corrected_heading_index_entries':len(d['metadata']['prior_index_corrections'])},'errors':errors,'limits':['Mechanical coverage and reference checks do not establish pedagogical sufficiency.','No student timing or example-code compilation was performed for this planning-only change.','Source prompts and answers need item-level blueprint assignment and verification.','No existing chapter map, blueprint, content or release gate was approved by this task.']}
(HERE/'validation.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
raise SystemExit(bool(errors))
