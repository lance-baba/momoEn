"""Cross-check all extended audio assets against their script and timestamps."""
from pathlib import Path
import json,hashlib,subprocess,sys,concurrent.futures
root=Path('dist/library')
def validate(m):
 audio=m.with_suffix('.mp3')
 sha,marks=json.loads(m.read_text())
 if m.stem.startswith('s'):
  _,data,times=json.loads('['+(root/(m.stem+'.js')).read_text().split('(',1)[1][:-2]+']')
  words=data[1:]
  assert marks==times[0],m
 else:
  words=json.loads((Path('tools/library/data')/m.name).read_text())[1:]
  assert sha==hashlib.sha256(json.dumps([r[1] for r in words]).encode()).hexdigest(),m
 assert len(marks)==len(words)+1 and marks[0]==0
 for (key,en,cn),start,end in zip(words,marks,marks[1:]):
  kind,icon,*rest=key.split(':')
  assert kind in ['flag','play','game','tile','pair','talk','lab']
  assert en.strip() and cn.strip()
  assert 'on next monday' not in en.lower(),(m,en)
  if 'exhibit at the ' in en:
   venue=en.split('exhibit at the ')[1].split(',')[0].rstrip('.')
   assert venue in ('library','city museum','exhibition hall','science center','community center','museum','fairgrounds','park','station','convention center'),(m,en)
  icons=[icon]
  if kind=='lab':icons=rest[:2]
  if kind in ['game','tile']:icons.append(rest[-1])
  if kind in ['play','pair'] and len(rest)>1:icons.append(rest[0])
  for name in icons:
   if name in ('mic','robot'):continue  # Canvas drawings
   assert (root/'icons'/(name+'.png')).is_file(),name
  assert .5<end-start<12,(m,en)
 raw=subprocess.check_output(['ffmpeg','-threads','1','-loglevel','error','-xerror','-i',str(audio),'-f','s16le','-ar','22050','-ac','1','-'])
 assert abs(len(raw)/44100-marks[-1])<.035,m
 return marks[-1]
if __name__=='__main__':
 tracks=[f for f in root.glob('*/*.json') if f.parent.name!='icons']
 with concurrent.futures.ThreadPoolExecutor(2) as pool:
  duration=sum(pool.map(validate,tracks))
 print('Verified',len(tracks),'tracks,',round(duration),'seconds')
 if '--partial' not in sys.argv:assert len(tracks)==524
