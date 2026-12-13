"""Render US family listening tracks once. No synthesis or model download on the device."""
from pathlib import Path
import os,sys,hashlib,json,subprocess,concurrent.futures as cf,time
root=Path('dist')
out=root/'listen'
def read(js):
 return json.loads((root/js).read_text().strip().rstrip(';').split('=',1)[1].split(',groups=')[0])
EXTRA=[76,77,82,86,90,93,94,95,96,98,100,101]
def existing(extra=False):
 catalog=read('catalog.js')
 lessons=read('lessons.js')
 speakers=read('speakers.js')
 cuts=read('dialogues.js')
 for k in EXTRA if extra else [0,1,2,3,4,6,7,8,9,11,32,34,36,38,42,46,48,50,72,73,85,88,97,99,*range(526,536)]:
  head,name,_,_,g=catalog[k][:5]
  if k<12: lines=lessons[k][1:]
  else:
   js=(root/'library'/(name+'.js')).read_text()
   lines=json.loads('['+js.split('(',1)[1][:-2]+']')[1][1:]
  if extra:
   end=next(n for n,(cue,*_) in enumerate(lines) if cue.endswith(':3'))
   assert all(r[0].endswith((':1',':2')) for r in lines[1:end])
   lines=lines[1:end]
  elif str(k) in cuts:
   start,_,times=cuts[str(k)]
   lines=lines[start:start+len(times)-1]
  roles=speakers.get(str(k),'0'*len(lines))
  cues=[]
  for n,(key,en,zh) in enumerate(lines):
   role=key.split(':')[-1] if key.startswith(('lab:','talk:')) else roles[n]
   cues.append([int(role),en])
  yield k,g,cues
def transcript_hash(g,lines):
 return hashlib.sha256(json.dumps([g,lines]).encode()).hexdigest()

def init(folder,model):
 global np,voices,net
 import numpy as np
 import onnxruntime as ort
 from kokoro_onnx import Kokoro
 options=ort.SessionOptions()
 options.inter_op_num_threads=options.intra_op_num_threads=1
 options.log_severity_level=3
 session=ort.InferenceSession(str(Path(folder)/model),sess_options=options,providers=['CPUExecutionProvider'])
 net=Kokoro.from_session(session,str(Path(folder)/'voices.bin'))
 voices=[net.voices[x] for x in ('af_heart','af_heart','am_fenrir')]
def synth(job):
 path,role,en,speed=job
 w,sr=net.create(en,voice=voices[role],lang='en-us',speed=speed,sentence_pause=.19,clause_pause=.08)
 assert sr==24000 and np.isfinite(w).all() and np.max(abs(w))>.01,en
 ix=np.flatnonzero(abs(w)>.001)
 w=w[max(0,ix[0]-1480):ix[-1]+2400]
 # Preserve soft consonants, level each turn, leave headroom for MP3 peaks.
 w*=min(.135/np.sqrt(np.mean(w[abs(w)>.015]**2)),.92/np.max(abs(w)))
 w[:72]*=np.linspace(0,1,72);w[-72:]*=np.linspace(1,0,72)
 tmp=path.with_suffix('.'+str(os.getpid()))
 tmp.write_bytes((32767*w).astype('<i2').tobytes());tmp.replace(path)
 return path
def render(items,folder,cache,model='full.onnx',workers=4):
 cache.mkdir(exist_ok=True,parents=True);out.mkdir(exist_ok=True)
 jobs={};tracks=[]
 for k,g,lines in items:
  speed=[.75,.79,.83,.86][g]
  sources=[]
  for role,en in lines:
   digest=hashlib.sha256(json.dumps([model,role,en,speed,'us-v1']).encode()).hexdigest()
   path=cache/digest
   if not path.is_file():jobs[path]=(path,role,en,speed)
   sources.append(path)
  tracks.append((k,g,sources,transcript_hash(g,lines)))
 print('Queued',len(tracks),'episodes,',len(jobs),'new lines',flush=True)
 start=time.time()
 with cf.ProcessPoolExecutor(workers,initializer=init,initargs=(folder,model)) as pool:
  running={path:pool.submit(synth,job) for path,job in jobs.items()}
  for k,g,paths,digest in tracks:
   marks=[0];pcm=bytearray()
   for path in paths:
    if path in running:running[path].result()
    pcm.extend(path.read_bytes())
    pcm.extend(bytes(2*int(24000*[.38,.32,.26,.22][g])))
    marks.append(round(len(pcm)/48000,3))
   file=out/str(k)
   subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','24000','-ac','1','-i','-','-b:a','80k',str(file)+'.mp3'],input=pcm,check=True)
   file.with_suffix('.json').write_text(json.dumps([digest,marks]))
   print(k,round(marks[-1],1),'s',round(time.time()-start),'elapsed',flush=True)
if __name__=='__main__':
 if sys.argv[1] in ('old','extra'):items=list(existing(sys.argv[1]=='extra'))
 else:
  from stories import new_tracks
  items=list(new_tracks(sys.argv[1:]))
 render(items,os.environ['KOKORO'],Path(os.environ['STORY_CACHE']))
