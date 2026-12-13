"""Offline production for the extended bilingual collection. One process per voice."""
import json,sys,os,subprocess,time,hashlib
from pathlib import Path
import numpy as np
import onnxruntime as ort
from piper_tts import PiperVoice,SynthesisConfig
def options(fn=ort.SessionOptions):
 o=fn();o.intra_op_num_threads=1;o.inter_op_num_threads=1;return o
ort.SessionOptions=options
voice=sys.argv[1]
model=sys.argv[2]
v=PiperVoice.load(model)
sr=v.config.sample_rate
out=Path('dist/library')/voice
out.mkdir(exist_ok=True)
def produce(src):
 data=json.loads(src.read_text())
 g=int(src.stem[0])
 config=SynthesisConfig(speaker_id=None if voice=='us' else v.config.speaker_id_map[voice],
     length_scale=[1.13,1.08,1.035,1][g],noise_scale=.4,noise_w_scale=.52)
 target=out/(src.stem+'.mp3')
 m=out/(src.stem+'.json')
 key=hashlib.sha256(json.dumps([r[1] for r in data[1:]]).encode()).hexdigest()
 if m.exists() and target.exists() and json.loads(m.read_text())[0]==key:return
 buf=bytearray();marks=[]
 for n,(_,line,_) in enumerate(data[1:]):
  raw=b''.join(c.audio_int16_bytes for c in v.synthesize(line,config))
  active=np.flatnonzero(abs(np.frombuffer(raw,dtype='<i2').astype('int32'))>90)
  assert len(active)>100,line
  marks.append(round(len(buf)/(2*sr),3))
  buf.extend(raw[2*max(0,active[0]-int(.055*sr)):2*(active[-1]+int(.105*sr))])
  gap=[.46,.36,.29,.24][g]+(.08 if line.endswith('?') else 0)
  buf.extend(bytes(2*int(sr*(.58 if n==len(data)-2 else gap))))
 marks.append(round(len(buf)/(2*sr),3))
 subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-18:TP=-2:LRA=8','-ar',str(sr),'-b:a','40k',str(target)],input=buf,check=True)
 m.write_text(json.dumps([key,marks]))
 print(src.stem,marks[-1],flush=True)
while True:
 for src in sorted(Path('tools/library/data').glob('*.json')):produce(src)
 if '--watch' not in sys.argv or Path('/tmp/momo-done').exists():break
 time.sleep(3)
