"""Run from repository root with Piper 1.9, numpy and ffmpeg. Supply Lessac and VCTK onnx paths."""
import sys, json, subprocess, pathlib, numpy as np
from piper_tts import PiperVoice,SynthesisConfig
root=pathlib.Path('dist')
lessons=json.loads((root/'lessons.js').read_text().split('=',1)[1])
timeline=[]
for name in ['', 'p225','p374','p248']:
    if name in ('','p225'):
        v=PiperVoice.load(sys.argv[2 if name else 1])
    sr=v.config.sample_rate
    timeline.append([])
    for i,lesson in enumerate(lessons):
        cfg=SynthesisConfig(speaker_id=v.config.speaker_id_map[name] if name else None,
            length_scale=[1.09,1.05,1,.99][i//3],noise_scale=.38,noise_w_scale=.5)
        audio=bytearray();marks=[]
        for n,(_,line,_) in enumerate(lesson[1:]):
            raw=b''.join(c.audio_int16_bytes for c in v.synthesize(line,cfg))
            samples=np.frombuffer(raw,dtype='<i2')
            active=np.flatnonzero(abs(samples.astype('int32'))>90)
            assert len(active)>100
            marks.append(round(len(audio)/(2*sr),3))
            # Keep weak initial/final consonants. Vary the breath between turns.
            start=max(0,active[0]-int(.055*sr))
            stop=min(len(samples),active[-1]+int(.105*sr))
            audio.extend(raw[2*start:2*stop])
            gap=[.46,.36,.29,.24][i//3]+(.08 if line.endswith('?') else 0)
            if n==len(lesson)-2:gap=.58
            audio.extend(bytes(2*int(sr*gap)))
        marks.append(round(len(audio)/(2*sr),3))
        timeline[-1].append(marks)
        target=root/name/f'{i}.mp3'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-18:TP=-2:LRA=8','-ar',str(sr),'-b:a','64k',str(target)],input=audio,check=True)
        print(name,i,marks[-1],flush=True)
(root/'marks.js').write_text('var timings='+json.dumps(timeline))
