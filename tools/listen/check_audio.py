"""Decode every family recording and check the audio against the player clock."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import hashlib,json,subprocess
import numpy as np

def check(track):
    probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(track)]))['streams'][0]
    assert (probe['codec_name'],probe['sample_rate'],probe['channels'],probe['bit_rate'])==('mp3','24000',1,'80000'), track
    data=subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',str(track),'-f','f32le','-'])
    raw=np.frombuffer(data,dtype='<f4')
    _,marks=json.loads(track.with_suffix('.json').read_text())
    assert abs(len(raw)/24000-marks[-1])<=.002,track  # MP3 tail padding and millisecond rounding
    for a,b in zip(marks,marks[1:]):
        samples=raw[round(a*24000):round(b*24000)]
        assert len(samples) and np.mean(samples**2)>.0001,(track,a)
    return len(marks)-1,hashlib.sha256(data).digest(),abs(raw).max().item()

if __name__=='__main__':
    with ThreadPoolExecutor(3) as pool:
        stats=list(pool.map(check,sorted(Path('dist/listen').glob('*.mp3'))))
    assert len(stats)==len({s[1] for s in stats})==148
    print(len(stats),'distinct recordings,',sum(s[0] for s in stats),'cues, peak',max(s[2] for s in stats))
