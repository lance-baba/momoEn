"""Keep audio metadata separate from the small, immediately usable catalog."""
import json,sys,hashlib,re,csv
from levels import grade
from practice import practice
from pathlib import Path
voices=['us']
dist=Path('dist')
root=dist/'library'
preview='--preview' in sys.argv
def readjs(name):
 return json.loads((dist/name).read_text().split('=',1)[1])
def compact(x):
 return json.dumps(x,ensure_ascii=False,separators=(',',':'))
old=readjs('lessons.js')
timings=readjs('marks.js')
all_lessons=old.copy()
us_tracks=timings[0].copy()
groups=[list(range(g*3,g*3+3)) for g in range(4)]
catalog=[[lesson[0],None,[b[i][-1] for b in timings],len(lesson)-1,i//3] for i,lesson in enumerate(old)]
seen=[set() for g in groups]
unique=[[0]*len(voices) for g in groups]
def count(g,lesson,bank):
 for n,row in enumerate(lesson[1:]):
  key=re.sub(r'[^a-z0-9]','',row[1].lower())
  if key in seen[g]:continue
  seen[g].add(key)
  for j,track in enumerate(bank):
   unique[g][j]+=track[n+1]-track[n]
for n,c in enumerate(old):
 count(n//3,c,[b[n] for b in timings])
for src in sorted(Path('tools/library/data').glob('*.json')):
 name=src.stem
 g=int(name[0])
 k=len(catalog)
 lesson=json.loads(src.read_text())
 all_lessons.append(lesson)
 sha=hashlib.sha256(json.dumps([r[1] for r in lesson[1:]]).encode()).hexdigest()
 tracks=[]
 for v in voices:
  m=root/v/(name+'.json')
  if preview and not m.exists():tracks.append(tracks[0] if tracks else [round(n*2.7,2) for n in range(len(lesson))]);continue
  code,marks=json.loads(m.read_text())
  assert (preview or code==sha) and len(marks)==len(lesson) and marks[0]==0 and (root/v/(name+'.mp3')).stat().st_size>10000,name
  assert all(.5<b-a<12 for a,b in zip(marks,marks[1:])),(name,v)
  tracks.append(marks)
 us_tracks.append(tracks[0])
 groups[g].append(k)
 catalog.append([lesson[0],name,[s[-1] for s in tracks],len(lesson)-1,g])
 count(g,lesson,tracks)
 (root/(name+'.js')).write_text('registerLesson('+str(k)+','+compact(lesson)+','+compact(tracks)+');')
report=grade(catalog,groups,all_lessons)
with open('tools/library/order.csv','w',newline='') as f:
 writer=csv.writer(f,lineterminator='\n')
 writer.writerow(['group','position','stage','stable_id','lesson','words_per_line','lexical_load','us_wpm','task'])
 writer.writerows(report)
from series.catalog import expand
tasks=practice(all_lessons,us_tracks)
expand(root,catalog,groups,all_lessons,us_tracks,tasks,count,preview)
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"listen"))
from package_stories import append_stories
append_stories(root,catalog,groups,all_lessons,us_tracks,tasks,count)
with open('tools/library/series.csv','w',newline='') as f:
 writer=csv.writer(f,lineterminator='\n')
 writer.writerow(['group','position','id','title','stage','seconds','aim','focus','partner'])
 for g,ids in enumerate(groups):
  for pos,k in enumerate(ids):
   writer.writerow([g,pos+1,k,catalog[k][0],catalog[k][5]+1,catalog[k][2][0],*tasks[k][:2],tasks[k][3][0]])
for g,ids in enumerate(groups):
 print(g,len(ids),sum(catalog[k][3] for k in ids),len(seen[g]),[round(sum(catalog[k][2][j] for k in ids)) for j in range(len(voices))],[round(v) for v in unique[g]])
 if not preview:assert min(unique[g])>=18000
(dist/'catalog.js').write_text('var catalog='+compact(catalog)+',groups='+compact(groups)+';')

(dist/'practice.js').write_text('var tasks='+compact(tasks)+';')
if not preview:
 from dialogues import export
 clips=export(root,catalog,all_lessons,us_tracks)
 (dist/'dialogues.js').write_text('var dialogues='+compact(clips)+';')
