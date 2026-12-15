"""Render the short foundation lessons and the two-role conversations offline.
Run: python tools/library/voice.py us lessac.onnx vctk.onnx
Then run with --join to export the US foundation timeline.
"""
from pathlib import Path
import hashlib,json,sys,subprocess
from roles import STARTERS,PARTNER
dist=Path('dist')
old=json.loads((dist/'lessons.js').read_text().split('=',1)[1])
scratch=Path('tools/library/times')
scratch.mkdir(exist_ok=True)
if sys.argv[1]=='--join':
 banks=[json.loads((scratch/(v+'.json')).read_text()) for v in PARTNER]
 (dist/'marks.js').write_text('var timings='+json.dumps(banks))
 (dist/'speakers.js').write_text('var speakers='+json.dumps(STARTERS))
 sys.exit()
import numpy as np
import onnxruntime as ort
from piper_tts import PiperVoice,SynthesisConfig
def options(fn=ort.SessionOptions):
 o=fn();o.intra_op_num_threads=1;o.inter_op_num_threads=1;return o
ort.SessionOptions=options
accent,lessac,vctk=sys.argv[1:4]
multi=PiperVoice.load(vctk)
assert accent=='us'
main=PiperVoice.load(lessac)
multi.config.espeak_voice='en-us'
sr=main.config.sample_rate
assert sr==multi.config.sample_rate==22050
def speak(text,role,scale):
 voice=multi if role==2 else main
 speaker=PARTNER[accent] if role==2 else accent
 cfg=SynthesisConfig(speaker_id=voice.config.speaker_id_map.get(speaker),length_scale=scale,noise_scale=.36,noise_w_scale=.48)
 raw=b''.join(c.audio_int16_bytes for c in voice.synthesize(text,cfg))
 x=np.frombuffer(raw,dtype='<i2').astype('float32')
 active=np.flatnonzero(abs(x)>80)
 assert len(active)>100,text
 x=x[max(0,active[0]-int(.052*sr)):active[-1]+int(.095*sr)]
 # Level-match the active speech, preserving dynamics within the phrase.
 rms=np.sqrt(np.mean(x[abs(x)>300]**2))
 x*=np.clip(5300/rms,.55,1.6)
 x=30000*np.tanh(x/30000)
 fade=min(len(x)//4,96)
 x[:fade]*=np.linspace(0,1,fade);x[-fade:]*=np.linspace(1,0,fade)
 return x.astype('<i2').tobytes()
def render(rows,roles,g,path):
 buf=bytearray();marks=[]
 for n,((cue,text,_),role) in enumerate(zip(rows,roles)):
  nextrole=roles[n+1] if n+1<len(roles) else None
  q=text.endswith('?')
  scale=[1.095,1.045,1.01,1][g]
  if role in [1,2]:
   scale*=1.08 if len(text.split())>6 else 1.015
   gap=.10 if nextrole==role else (.22 if q else .16)
   if nextrole==0:gap=.48
  elif cue.startswith('talk:'):
   scale*=1.095
   gap=.68 if q else .23
   if n==0:gap=.42
  else:
   gap=[.39,.315,.24,.215][g]+(.105 if q else 0)
   if role==3:gap=.5
   if cue in ['tap','clap','hop','double','up','down','wave']:gap=.46
   if cue in ['sleep','close','dream']:scale*=1.06;gap=.5
  if nextrole is None:gap=.48
  marks.append(round(len(buf)/(2*sr),3))
  buf.extend(speak(text,role,scale));buf.extend(bytes(2*int(sr*gap)))
 assert len(marks)==len(rows)
 marks.append(round(len(buf)/(2*sr),3))
 tmp=path.with_suffix('.new.mp3')
 subprocess.run(['ffmpeg','-threads','1','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-18:TP=-2:LRA=8','-ar',str(sr),'-b:a','56k',str(tmp)],input=buf,check=True)
 tmp.replace(path)
 print(path,marks[-1],flush=True)
 return marks
def extra():
 # Short stories and listening questions. Leave a response beat before answers.
 stems=[f'1-{i:02}' for i in range(0,20,2)]+['2-03','2-07','1-07','1-13']
 for stem in (sys.argv[5:] or stems):
  rows=json.loads(Path(f'tools/library/data/{stem}.json').read_text())[1:]
  roles=[0]*len(rows)
  if stem[0]=='2':
   for n,r in enumerate(rows):
    if r[1].endswith('?'):roles[n]=3
  marks=render(rows,roles,int(stem[0]),dist/'library'/accent/(stem+'.mp3'))
  key=hashlib.sha256(json.dumps([r[1] for r in rows]).encode()).hexdigest()
  (dist/'library'/accent/(stem+'.json')).write_text(json.dumps([key,marks]))
if '--extra' in sys.argv:
 extra()
 sys.exit()
if '--dialogues' not in sys.argv:
 bank=[]
 for i,lesson in enumerate(old):
  rows=lesson[1:];roles=list(map(int,STARTERS.get(i,'0'*len(rows))))
  bank.append(render(rows,roles,i//3,dist/f'{i}.mp3'))
 (scratch/(accent+'.json')).write_text(json.dumps(bank))
if '--starters' not in sys.argv:
 for src in sorted(Path('tools/library/data').glob('3-*.json')):
  rows=json.loads(src.read_text())[1:]
  roles=[{'1':1,'2':2}.get(r[0].split(':')[-1],0) for r in rows]
  out=dist/'library'/accent/src.stem
  key=hashlib.sha256(json.dumps([r[1] for r in rows]).encode()).hexdigest()
  if '--changed-only' in sys.argv and out.with_suffix('.mp3').exists() and out.with_suffix('.json').exists():
   if json.loads(out.with_suffix('.json').read_text())[0]==key:continue
  marks=render(rows,roles,3,out.with_suffix('.mp3'))
  out.with_suffix('.json').write_text(json.dumps([key,marks]))
