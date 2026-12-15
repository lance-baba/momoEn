"""Season 15 and later. Each illustrated paragraph is a seek point, short utterances are subtitles."""
from pathlib import Path
import re
base=Path(__file__).parent/'season'
# Resolve cues at build time so older TVs only need to draw two cached sprites.
actions=[
 ('sleep',r'asleep|fell asleep|sleeping|good night'),
 ('shadow',r'shadow'),('shake',r'shake|shaking|shook'),
 ('jump',r'jump|hop|leap'),('tap',r'knock|tap|pat|clap'),
 ('high',r'fly|flies|flew|float|lift|rise'),('fall',r'fell|fall|drop|drip'),
 ('drive',r'drive|drove|ride|road|wheel'),('near',r'closer|near|beside'),
 ('gone',r'disappear|vanish|flew away'),('spin',r'spin|circle'),
 ('snap',r'camera|photo'),('grow',r'grow|bigger|grew'),('low',r'floor|ground|below')
]
icons={f.stem for f in Path('dist/library/icons').glob('*.png')}|{'mic','robot','dino'}
def illustration(hero,prop,en,j):
 words=re.findall('[a-z]+',en.lower())
 # Prefer a named object if it occurs in this line.
 items=[w for w in words if w in icons and w!=hero and w not in ('orange','rock','brush','seal','train','dress','watch','can','pan','ship','bear','turkey')]
 if items and prop not in words:prop=items[-1]
 action=next((a for a,pattern in actions if re.search(r'\b('+pattern+r')(s|ed|ing)?\b',en,re.I)),'side' if j else 'arrive')
 return prop,action

def wrap_caption(text):
 words=text.split()
 while len(' '.join(words))>150:
  cut=max(n for n in range(1,len(words)) if len(' '.join(words[:n]))<=150)
  phrase=' '.join(words[:cut])
  if phrase.rfind(',')>=65:
   cut=len(phrase[:phrase.rfind(',')+1].split())
  yield ' '.join(words[:cut])
  words=words[cut:]
 if words:yield ' '.join(words)

def episodes(p):
 head,*stories=p.read_text().strip().split('\n@')
 title,level,hero,scene,guide=head.split('|')
 sentence_break=r'(?<=[.?!]) +' if p.parent==base else r'(?<=[.?!]) +|(?<=[.?!][”’]) +'
 for story in stories:
  h,*paras=story.splitlines()
  name,summary=h.split('|')
  rows=[];chapters=[]
  for para in paras:
   fields=para.split('|')
   if len(fields)==2:
    icon,txt=fields
    role='0'
   else:
    icon,role,txt=fields
    assert role in ('1','2'),(p,role)
   chunks=[]
   for sent in re.split(sentence_break,txt):
    if chunks and len(chunks[-1])+len(sent)<[55,85,115,128][int(p.stem[0])]:chunks[-1]+=' '+sent
    else:chunks.append(sent)
   if p.parent!=base:
    chunks=[piece for chunk in chunks for piece in wrap_caption(chunk)]
   icon,_,motion=icon.partition('@')
   assert motion in ('','cover','hidden','wag','reveal','rug'),(p,motion)
   chapters.append((len(rows),icon))
   for j,en in enumerate(chunks):
    assert hero in icons and icon in icons,(hero,icon)
    prop,action=illustration(hero,icon,en,j)
    if motion:prop,action=icon,'hidden' if motion=='cover' and j else 'rug' if motion=='reveal' and j else motion
    cue=':'.join(['lab',scene,hero,prop,action,role])
    rows.append((cue,en))
  yield name,summary,rows,chapters
if __name__=='__main__':
 for folder in (base,base.with_name('season16'),base.with_name('season17'),base.with_name('season21')):
  for p in sorted(folder.glob('*.txt')):
   g=int(p.stem[0]);a=list(episodes(p));w=sum(len(en.split()) for _,_,rows,_ in a for _,en in rows);n=sum(len(rows) for _,_,rows,_ in a)
   print(p.parent.name,p.stem,len(a),w,n,round(w*60/[95,110,130,140][g]+.25*n))

WPM=[95,110,130,140]
RANK={'Pre-A1':0,'A1':2,'A2':3,'B1':4,'B2':5}

def append_season(root,catalog,lessons,banks,count,intro,sections,text_only,index,compact,version=15,*,line_captions):
 albums=[]
 folder=base if version==15 else base.with_name(f'season{version}')
 for p in sorted(folder.glob('*.txt')):
  g=int(p.stem[0])
  title,level,hero,scene,guide=p.read_text().splitlines()[0].split('|')
  hints=iter(p.with_suffix('.zh').read_text().splitlines())
  translations=p.with_suffix('.captions')
  lines=iter(translations.read_text().splitlines()) if translations.exists() else None
  ids=[]
  for n,(name,summary,rows,parts) in enumerate(episodes(p),1):
   k=len(catalog)
   ids.append(k)
   key=f'v{version}-{p.stem}-{n:02}'
   intro[k]=summary
   text_only[k]=True
   sections[k]=[(j,next(hints)) for j,_ in parts]
   if lines is not None:line_captions[k]=1
   captions=dict(sections[k])
   lesson=[name]
   marks=[0]
   for j,(cue,en) in enumerate(rows):
    if lines is not None:
     source,_,zh=next(lines,'').strip().partition('|')
     assert source==en,(key,j,'Recheck translation after English edit',source,en)
     assert re.search('[一-鿿]',zh),(key,j,en)
    elif j in captions:zh=captions[j].strip()
    assert zh and len(en)<360,(key,en)
    lesson.append([cue,en,zh])
    marks.append(round(marks[-1]+len(en.split())*60/WPM[g]+.25,3))
    for word in sorted(set(re.findall('[a-z]+',en.lower()))):
     if len(word)>=4:index[g,word].append((k,j))
   lessons.append(lesson)
   banks.append(marks)
   count(g,lesson,[marks])
   catalog.append([name,key,[marks[-1]],len(rows),g,min(2,max(0,RANK[level]-g)),0])
   (root/(key+'.js')).write_text('registerLesson('+str(k)+','+compact(lesson)+',['+compact(marks)+']);')
  assert next(hints,None) is None,p
  assert lines is None or next(lines,None) is None,translations
  albums.append([title,ids,level+' · 设备朗读',guide,RANK[level]])
 if version==15:assert len(albums)==16
 return albums
