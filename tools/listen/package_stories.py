"""Append original stories without moving any saved lesson or album ID."""
from pathlib import Path
import json,re
from collections import Counter, defaultdict
from stories import books
from render import existing, EXTRA, transcript_hash

# Age, first chapter, last chapter, series, genre, listening demands, relative difficulty
SERIES=[
 (0,1,8,'小兔出门啦','亲子日常','听懂穿衣、出门和游戏中的短句',0),
 (0,9,14,'池塘边的小鸭','动物故事','听出动作和高低、远近',0),
 (0,15,20,'小熊的火车','想象游戏','跟着声音找乘客和车站',1),
 (0,21,25,'小鸡的农场','农场日常','听出动物和它们的动作',1),
 (0,26,32,'晚安小猫','睡前故事','跟着重复的短句慢慢安静下来',0),
 (1,1,6,'小树邮局','森林来信','猜猜皮普要把信送给谁',2),
 (1,7,12,'小熊餐厅','生活童话','跟小熊一起解决开店的小麻烦',1),
 (1,13,18,'海滩剧场','朋友合作','听出朋友们各自的拿手好戏',2),
 (1,19,23,'托比修理铺','生活观察','跟着声音找出物件出了什么问题',2),
 (2,1,6,'校园声音地图','双人对话','听懂米娅和利奥如何用声音指路',3),
 (2,7,14,'蓝鸟风筝','户外探索','跟住做风筝、试飞中的变化',3),
 (2,15,18,'科学社 · 纸桥','动手实验','听懂不同折法带来的变化',3),
 (2,19,25,'科学社 · 花园来信','自然观察','跟着观察记录找出原因',4),
 (3,1,7,'校园电台 · 失踪的掌声','校园推理','对比采访里不同人的记忆',4),
 (3,8,14,'周五的末班校车','校园协作','听懂时间安排和各方的理由',4)
]
LONG=[
 (0,33,35,'小熊船长','Pre-A1 · 睡前与起床','听懂身体动作和方位',0),
 (1,24,26,'小树邮局 · 水下的信','A1 · 生活童话','听懂请求和解决问题的顺序',2),
 (2,26,28,'诺拉的岛屿相册','A2 · 海岛探秘','跟着照片寻找证据，比较实验结果',3),
 (3,15,17,'校园电台 · 夜班来信','B1–B2 · 采访纪实','区分证据、推断和人物视角',5)
]
PARTS=[
 [(0,'出航'),(11,'船底的怪声'),(22,'小脚也搭船'),(30,'月亮去哪儿了')],
 [(0,'醒来的船长'),(10,'香味从哪来'),(18,'篮子里的乘客')],
 [(0,'果酱印'),(10,'洗不掉的红点')],
 [(0,'云的地址'),(10,'一滴雨'),(16,'羽毛的秘密'),(23,'一池小鼻子')],
 [(0,'云的回信'),(7,'沉下去的瓶子'),(13,'玻璃里的字'),(18,'生日礼物')],
 [(0,'装声音的盒子'),(6,'落叶的声音'),(13,'城市的回礼')],
 [(0,'照片里的疑点'),(11,'塔里的博物馆'),(19,'薯片袋实验'),(27,'三次闪光')],
 [(0,'外公的暑假'),(10,'旅馆开张'),(17,'住客去哪了'),(25,'真正的城市')],
 [(0,'移位的小岛'),(5,'餐桌实验'),(11,'两个码头')],
 [(0,'两位来电者'),(12,'两次呼吸'),(20,'藏在尾音里的笑'),(28,'伞柄里的票'),(37,'三个人的留言')],
 [(0,'一份请求'),(11,'找到西奥'),(22,'各自的心事'),(31,'给沉默留时间'),(39,'四十个答案')],
 [(0,'纸飞机来信'),(7,'安静的教室'),(12,'听见和看见')]
]
EXTRAS=[
 ['放学后的计划',[77,86,94,100],'校园交流','跟上同学讨论时间和资料的细节',4],
 ['社区活动日',[82,96,98,95],'合作对话','听懂排练、采访和布展的分工',5],
 ['周末去哪里',[76,90,93,101],'生活对话','比较出游和购物的不同选择',5]
]
SUMMARIES=dict(zip(EXTRA,[
 '骑车游湖前，先问清沿途哪里适合停下来。','小说才读了一半，明天就要还书了。','两组人要用同一间排练室，该怎么安排？',
 '口语课和别的安排冲突了，该换哪个时间？','准备出发旅行，哪一版指南更适合？','常在家做饭，报哪一组烹饪课合适？',
 '报告就要开始，投影仪却没有画面。','周末去公园做志愿者，要带些什么？','采访科学家的时间要改，节目怎么办？',
 '照片挂在窗边很好看，可是光线合适吗？','同学们互相分享课堂笔记，图表能打开吗？','周日要办派对，一个大蛋糕够吗？'
],strict=True))

def compact(data):
 return json.dumps(data,ensure_ascii=False,separators=(',',':'))

def marks_for(key,g,rows):
 path=Path('dist/listen')/str(key)
 digest,marks=json.loads(path.with_suffix('.json').read_text())
 assert digest==transcript_hash(g,rows),f'Render {key} again after script change'
 assert len(marks)==len(rows)+1 and marks[0]==0 and all(.4<b-a<16 for a,b in zip(marks,marks[1:])),key
 assert abs(path.with_suffix('.mp3').stat().st_size/10000-marks[-1])<.2,key
 return marks

def append_stories(root,catalog,groups,lessons,banks,tasks,count):
 studio={}
 for extra in (False,True):
  for k,g,cues in existing(extra):
   first=int(len(cues)!=catalog[k][3])
   marks=marks_for(k,g,cues)
   focus=banks[k].index(tasks[k][2][1])-first
   studio[k]=[first,marks[focus:focus+2] if 0<=focus<len(cues) else None,marks]
 intro=SUMMARIES.copy()
 index=defaultdict(list)
 start=len(catalog)
 assert start==536
 paths=Path('tools/listen')
 extra=list(books(sorted((paths/'extra').glob('*.txt'))))
 local={x[0] for x in extra}
 entries=list(books(sorted((paths/'books').glob('*.txt'))+sorted((paths/'long').glob('*.txt'))))+extra
 records={key:(g,title,summary,rows) for key,g,title,summary,rows in entries}
 assert len(records)==len(entries)
 sections={};text_only={}
 shelf=[]
 for g,lo,hi,name,genre,goal,rank in SERIES+LONG:
  ids=[]
  for n in range(lo,hi+1):
   key=f'r{g}-{n:02}'
   band,title,summary,rows=records.pop(key)
   assert band==g
   k=len(catalog)
   ids.append(k)
   intro[k]=summary
   lesson=[title]+rows
   if k>=630:
    sections[k]=PARTS[k-630]
    assert all(x<len(rows) for x,_ in sections[k])
   if key in local:
    text_only[k]=True
    marks=[0]
    for _,en,_ in rows:
     marks.append(round(marks[-1]+len(en.split())*60/[105,125,145,155][g]+.25,3))
   else:
    marks=marks_for(key,g,[(int(cue.split(':')[-1]),en) for cue,en,_ in rows])
   lessons.append(lesson)
   banks.append(marks)
   count(g,lesson,[marks])
   catalog.append([title,key,[marks[-1]],len(rows),g,(2 if g==3 and k>=630 else int(g>=2 and rows[0][0].endswith(':0'))),0])
   (root/(key+'.js')).write_text('registerLesson('+str(k)+','+compact(lesson)+',['+compact(marks)+']);')
   for j,(_,en,_) in enumerate(rows):
    for word in sorted(set(re.findall('[a-z]+',en.lower()))):
     if len(word)>=4:index[g,word].append((k,j))
  shelf.append([name,ids,genre,goal,rank])
 assert not records
 from season import append_season
 line_captions={}
 new=append_season(root,catalog,lessons,banks,count,intro,sections,text_only,index,compact,line_captions=line_captions)
 assert len(catalog)==720
 new+=append_season(root,catalog,lessons,banks,count,intro,sections,text_only,index,compact,16,line_captions=line_captions)
 assert len(catalog)==870
 new+=append_season(root,catalog,lessons,banks,count,intro,sections,text_only,index,compact,17,line_captions=line_captions)
 assert len(catalog)==1114
 new+=append_season(root,catalog,lessons,banks,count,intro,sections,text_only,index,compact,21,line_captions=line_captions)
 episode_ids={row[1]:k for k,row in enumerate(catalog)}
 chain_keys=[
  ['v16-2e-01','v17-2d-01','v17-2e-01','v17-2f-01'],
  ['v16-3e-01','v17-3d-01','v17-3e-01','v17-3f-01']+
   [f'v21-3{part}-01' for part in 'abcdefgh'],
  [f'v21-2{part}-01' for part in 'abcd'],
  [f'v21-2{part}-01' for part in 'ef'],
 ]
 story_chains=[[episode_ids[key] for key in keys] for keys in chain_keys]
 for g,q in enumerate(groups):
  q.extend(k for k in range(start,len(catalog)) if catalog[k][4]==g)
  q.sort(key=lambda k:catalog[k][5])
  for j,k in enumerate(q):catalog[k][6]=round(3*j/(len(q)-1),4)
 def clip(k,n):
  return [k,banks[k][n],banks[k][n+1],*lessons[k][n+1][1:]]
 # Bind each review to two different scenes and to their own recordings.
 focus=json.loads(Path('tools/listen/words.json').read_text())
 # Keep existing review keys stable. New stories share a short core vocabulary.
 core = """light sound window door table chair rain water warm cold slowly hold
 garden street bridge school friend house book carry listen story room
 help voice name hand green black white blue open yellow left
 right follow walk reach bring turn quiet count wait watch ready morning
 night floor step stayed instead clock train letter stop
 play smile rest blanket picture remember together answer question plan
 pocket boat river hill tree leaves world alone found work hope
 wind path town time food clean shoes moon asleep heard learn find
 team reason note record signal change idea share show check back
 shadow corner empty first home phone under behind
 sing stand read press bell roof shelf field gate
 safe around soft hard dark early late music bright square
 stone small short after before strong color silent""".split()
 used = Counter()
 v17_index={key:[entry for entry in pool if entry[0]<1114] for key,pool in index.items()}
 legacy_index={key:[entry for entry in pool if entry[0]<870] for key,pool in v17_index.items()}
 v15_index={key:[entry for entry in pool if entry[0]<720] for key,pool in legacy_index.items()}

 for k in range(start,len(catalog)):
  _,key,_,_,g=catalog[k][:5]
  story_index=v15_index if k<720 else legacy_index if k<870 else v17_index if k<1114 else index
  if key in focus:
   word=focus[key]
  else:
   words=set(re.findall(r'[a-z]{4,}', ' '.join(row[1].lower() for row in lessons[k][1:])))
   candidates=[w for w in core if w in words and any(id!=k for id,_ in story_index.get((g,w),()))]
   if not candidates:
    candidates=sorted(w for w in words if any(id!=k for id,_ in story_index.get((g,w),())))
   word=min(candidates,key=lambda w:(used[g,w],-len(story_index[g,w])))
   used[g,word]+=1
  pool=story_index[g,word]
  by_length=lambda p:len(lessons[p[0]][p[1]+1][1])
  line=min((p for p in pool if p[0]==k),key=by_length)
  other=min((p for p in pool if p[0]!=k and clip(*p)[3]!=clip(*line)[3]),key=by_length)
  tasks.append(['听故事里的 '+word,word,clip(*line),clip(*other)])
 (root.parent/'studio.js').write_text('var studio='+compact(studio)+',shelf='+compact(shelf[:len(SERIES)]+EXTRAS+shelf[len(SERIES):]+new)+',sections='+compact(sections)+',textOnly='+compact(text_only)+',storyIntros='+compact(intro)+',storyChains='+compact(story_chains)+',lineCaptions='+compact(line_captions)+';')
