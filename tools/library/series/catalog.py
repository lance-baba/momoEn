"""Append immutable batch IDs after the original lessons. Never reorder stored IDs."""
from . import base,age1,age2,age3,club
from pathlib import Path
from collections import Counter,defaultdict
import re,json,hashlib
def compact(data):
 return json.dumps(data,ensure_ascii=False,separators=(',',':'))
def clean(text):
 return text.replace('|',' ')
def decorate(g,key,en):
 if g==0:return key+'::cards'
 if g==2:
  numbers='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split()
  tokens=re.findall('[a-z]+',en.lower())
  values=[str(numbers.index(t)) for t in tokens if t in numbers]
  if 'one' in tokens and 'the one' in en:values=[]
  return key+':'+(values[0] if values else '')+':'+(en.split()[0] if en.split()[0] in age2.names else '')
 if g==3:
  for text in (age3.days+[x+' Street' for x in age3.roads]+age3.points):
   if text in en:return key+':'+text.replace('the ','')
 return key

def expand(root,catalog,groups,lessons,banks,tasks,count,preview):
 start=len(catalog)
 goals={}
 for g,gen in enumerate([base.little,age1.lessons,age2.lessons,age3.lessons,club.lessons]):
  added=[]
  for n,u in enumerate(gen()):
   title,goal,word,rows=u
   band=g if g<4 else club.band(n)
   name=f's{g}-{n:03}'
   meta=root/'us'/(name+'.json')
   if not meta.exists() and preview:marks=[3*x for x in range(len(rows)+1)]
   else:
    digest,marks=json.loads(meta.read_text())
    assert hashlib.sha256(json.dumps(u).encode()).hexdigest()==digest,name
    assert marks[0]==0 and len(marks)==len(rows)+1 and all(.55<b-a<14 for a,b in zip(marks,marks[1:])),name
    assert meta.with_suffix('.mp3').stat().st_size>10000
   if g==0 and n>=90:title=base.themes[n%10]+'配对 · 听顺序'
   if g==2:
    title='综合听辨 · '+str(n+1)
    goal='听线索做判断 · 16 组小任务'
   lesson=[title]+[[decorate(g,key,en),clean(en),cn] for key,en,cn in rows]
   k=len(catalog);goals[k]=goal
   banks.append(marks);lessons.append(lesson);count(band,lesson,[marks])
   catalog.append([title,name,[marks[-1]],len(rows),band,0,0])
   (root/(name+'.js')).write_text('registerLesson('+str(k)+','+compact(lesson)+',['+compact(marks)+']);')
   added.append(k)
  if g==4:
   for band in (2,3):
    q=groups[band]
    q[3:3]=[k for k in added if catalog[k][4]==band]
    for j,k in enumerate(q):catalog[k][6]=round(3*j/(len(q)-1),4)
   continue
  # Sort by increasing spoken load. The youngest group follows a gesture progression.
  if g:
   def load(k):
    w=sum(len(row[1].split()) for row in lessons[k][1:])
    return w/(len(lessons[k])-1)+w/banks[k][-1]
   added.sort(key=load)
  for j,k in enumerate(added):catalog[k][5]=3*j//len(added)
  q=groups[g]
  q.extend(added);q.sort(key=lambda k:catalog[k][5])
  for j,k in enumerate(q):catalog[k][6]=round(3*j/(len(q)-1),4)
 # Prefer a distinct scene, the same age group and a short, clear sample.
 keys=[set(base.words),set(base.words),set(base.words)|set('minutes team route cards photos price number dollars matching display first last flag record cover start after missing study clock market picture equal costs map'.split()),
       set('group workshop class lesson course club available full schedule email details space free sent found missing pick behind describe left lost someone available person desk gate office center entrance replacement exchange shipment model sold receipt heading turn road take end street route construction meeting helping team supplies sign bring moved instead expecting deliver colleague leave accept arrive room reserve arrange hall before larger early chairs renting booked return deposit refund back need keep check morning afternoon monday tuesday wednesday thursday friday saturday'.split())]
 freq=Counter((catalog[k][4],t[1].lower()) for k,t in enumerate(tasks))
 index=defaultdict(list);options=defaultdict(list)
 for k in range(start,len(catalog)):
  g=catalog[k][4]
  for n,(_,en,cn) in enumerate(lessons[k][1:]):
   vocabulary={'balloon','car','straight','whistle','recording','bottle','star','voice','sound'} if catalog[k][1].startswith('s4-') else keys[g]
   for w in sorted(vocabulary.intersection(re.findall('[a-z]+',en.lower()))):
    index[g,w].append((k,n))
    options[k].append((w,n))
 def clip(k,n):
  return [k,banks[k][n],banks[k][n+1],*lessons[k][n+1][1:]]
 for k in range(start,len(catalog)):
  g=catalog[k][4]
  for w,n in sorted(options[k],key=lambda p:(freq[g,p[0]],p[1])):
   a=clip(k,n)
   choices=[(j,m) for j,m in index[g,w] if j!=k and lessons[j][m+1][1]!=a[3]]
   if not choices:continue
   j,m=min(choices,key=lambda pair:(catalog[k][0].split(' · ')[0]==catalog[pair[0]][0].split(' · ')[0],len(lessons[pair[0]][pair[1]+1][1])))
   tasks.append([goals[k],w,a,clip(j,m)])
   freq[g,w]+=1
   break
  else:raise ValueError(k)
 assert len(tasks)==len(catalog)
