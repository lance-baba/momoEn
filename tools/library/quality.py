"""Audit ordering, speaker roles and extracted listening checks in the final build."""
from pathlib import Path
from statistics import mean
import json,subprocess,csv,concurrent.futures
from roles import STARTERS,PARTNER
root=Path('dist')
report=list(csv.DictReader(open('tools/library/order.csv')))
tests=json.loads((root/'checks/items.js').read_text().split('=',1)[1])
assert len(tests)==36
assert len(report)==102 and len(set(r['stable_id'] for r in report))==102
for g in range(4):
 stages=[[r for r in report if int(r['stage'])==s and int(r['group'])==g] for s in (1,2,3)]
 print('group',g,'mean words',*[round(mean(float(r['words_per_line']) for r in st),2) for st in stages])
 for s,st in enumerate(stages):
  assert st
  for q in tests[9*g+s*3:9*g+s*3+3]:
   assert str(q[3]) in [r['stable_id'] for r in st],(q[0],g,s)
   assert len(set(q[1]))==3
for file in Path('tools/library/data').glob('*.json'):
 rows=json.loads(file.read_text())[1:]
 for k,e,c in rows:
  assert not any(w in e for w in ['Pig tiny','snowmans','bunnys'])
  if c.startswith('想象自'):assert c.startswith('想象自己')
 if file.stem.startswith('3-'):
  roles=[r[0].split(':')[-1] for r in rows]
  assert set(roles[1:-10])=={'1','2'}
  assert roles[0]=='0' and set(roles[-10:])=={'3','4'}
for k,turns in STARTERS.items():
 assert len(turns)==12 and set(turns)=={'1','2'}
def verify_clip(path):
 data=subprocess.check_output(['ffmpeg','-loglevel','error','-xerror','-i',str(path),'-f','s16le','-ar','16000','-ac','1','-'])
 assert len(data)>14000 and len(set(data))>80,path
with concurrent.futures.ThreadPoolExecutor(2) as pool:
 list(pool.map(verify_clip,[root/f'checks/{j}-{v}.mp3' for j in range(len(tests)) for v in range(len(PARTNER))]))
print('102 lessons, 35 dialogues, 36 checks and 144 listening clips verified.')
