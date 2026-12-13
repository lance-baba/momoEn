"""Check cue counts, timings, per-sentence pacing and decoded MP3 lengths."""
import json, subprocess
from pathlib import Path

def data(name):
    return json.loads(Path('dist',name+'.js').read_text().split('=',1)[1])

courses=data('lessons')
banks=data('marks')
assert len(courses)==12 and len(banks)==4
for folder,bank in zip(['','p225','p374','p248'],banks):
    assert len(bank)==len(courses)
    for i,marks in enumerate(bank):
        lesson=courses[i]
        assert len(lesson)==len(marks)==13 and marks[0]==0
        for row,start,end in zip(lesson[1:],marks,marks[1:]):
            assert len(row)==3 and all(row) and .65<end-start<9,(row,start,end)
        raw=subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',str(Path('dist',folder,f'{i}.mp3')),'-f','s16le','-ar','22050','-ac','1','-'])
        assert abs(len(raw)/44100-marks[-1])<.03
    print(folder or 'US',[round(sum(track[-1] for track in bank[j:j+3])) for j in range(0,12,3)])
