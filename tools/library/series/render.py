"""Synthesize reusable intonation groups, then encode one contiguous MP3 per lesson."""
import os,sys,hashlib,json,subprocess,concurrent.futures
from pathlib import Path
from .base import little
def init():
 global main,multi,np,Config
 import numpy as np
 import onnxruntime as ort
 from piper_tts import PiperVoice,SynthesisConfig
 Config=SynthesisConfig
 def opts(fn=ort.SessionOptions):
  o=fn();o.intra_op_num_threads=1;o.inter_op_num_threads=1;return o
 ort.SessionOptions=opts
 main=PiperVoice.load(sys.argv[2])
 multi=PiperVoice.load(sys.argv[3]);multi.config.espeak_voice='en-us'
def audio(arg):
 g,role,text=arg
 f=Path(sys.argv[4])/hashlib.sha256(str(arg).encode()).hexdigest()
 if not f.exists():
  v=multi if role==2 else main
  cfg=Config(speaker_id=v.config.speaker_id_map.get('p311') if role==2 else None,length_scale=[1.15,1.09,1.055,1.035][min(g,3)],noise_scale=.36,noise_w_scale=.48)
  raw=b''.join(c.audio_int16_bytes for c in v.synthesize(text,cfg))
  x=np.frombuffer(raw,dtype='<i2').astype('float32')
  ix=np.flatnonzero(abs(x)>80);assert len(ix)>100,text
  x=x[max(0,ix[0]-1000):ix[-1]+1800]
  x*=np.clip(4900/np.sqrt(np.mean(x[abs(x)>300]**2)),.55,1.7)
  x=30000*np.tanh(x/30000)
  x[:90]*=np.linspace(0,1,90);x[-90:]*=np.linspace(1,0,90)
  tmp=f.with_suffix('.'+str(os.getpid()))
  tmp.write_bytes(x.astype('<i2').tobytes());tmp.replace(f)
 return f.read_bytes()
def produce(arg):
 g,n,u=arg
 title,aim,word,rows=u
 root=Path('dist/library/us')/f's{g}-{n:03}'
 digest=hashlib.sha256(json.dumps(u).encode()).hexdigest()
 meta=root.with_suffix('.json')
 if meta.exists() and root.with_suffix('.mp3').exists() and json.loads(meta.read_text())[0]==digest:return json.loads(meta.read_text())[1][-1]
 buf=bytearray();marks=[0]
 for cue,en,cn in rows:
  role=int(cue.split(':')[-1])
  for j,part in enumerate(en.split('|')):
   if j:buf.extend(bytes(2*int(22050*.055)))
   buf.extend(audio((g,role,part)))
  buf.extend(bytes(2*int(22050*([.39,.31,.24,.17][min(g,3)]+(.14 if en.endswith('?') else 0)))))
  marks.append(round(len(buf)/44100,3))
 subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','22050','-ac','1','-i','-','-b:a','40k',str(root.with_suffix('.mp3'))],input=buf,check=True)
 meta.write_text(json.dumps([digest,marks]))
 return marks[-1]
if __name__=='__main__':
 g=int(sys.argv[1]);Path(sys.argv[4]).mkdir(exist_ok=True)
 from importlib import import_module
 from . import club
 series=[club.lessons] if g==4 else [little] if not g else [getattr(import_module('.age'+str(g),__package__),'lessons')]
 with concurrent.futures.ProcessPoolExecutor(4,initializer=init) as pool:
  total=0
  for n,duration in enumerate(pool.map(produce,[(g,n,u) for n,u in enumerate(series[0]())])):
   total+=duration;print(g,n,round(duration),round(total),flush=True)
