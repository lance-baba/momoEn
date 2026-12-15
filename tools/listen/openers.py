"""Rebuild the four opening albums' short scenes before library/pack.py.
Run as python -m tools.listen.openers with KOKORO and STORY_CACHE set.
The complete scenes also supply the matching course and quiz audio.
"""
import hashlib, json, os, shutil
from pathlib import Path

from tools.library.series import club
from .render import existing, render, read, out, root


def main():
    tracks = [(k,g,rows) for k,g,rows in existing() if k < 5]
    episodes = list(club.lessons())[:6]
    for n, (_,_,_,rows) in enumerate(episodes):
        tracks.append((526+n,club.band(n),[(int(key.split(':')[-1]),en) for key,en,_ in rows]))
    render(tracks,os.environ['KOKORO'],Path(os.environ['STORY_CACHE']),workers=2)
    banks = read('marks.js')
    for k,_,rows in tracks:
        marks = json.loads((out/f'{k}.json').read_text())[1]
        assert len(marks)==len(rows)+1
        if k < 5:
            banks[0][k] = marks
            target = root/f'{k}.mp3'
        else:
            n = k-526
            target = root/'library'/'us'/f's4-{n:03}.mp3'
            digest = hashlib.sha256(json.dumps(episodes[n]).encode()).hexdigest()
            target.with_suffix('.json').write_text(json.dumps([digest,marks]))
        shutil.copyfile(out/f'{k}.mp3',target)
    (root/'marks.js').write_text('var timings='+json.dumps(banks))
    Path('tools/library/times/us.json').write_text(json.dumps(banks[0]))


if __name__=='__main__':
    main()
