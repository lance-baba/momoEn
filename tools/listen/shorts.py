"""Rebuild full-length family scenes that also play as individual courses."""
import hashlib, json, os, shutil
from pathlib import Path
from .render import read, render, out, root


def main():
    lessons = read('lessons.js')
    roles = read('speakers.js')
    bank = read('marks.js')
    jobs = []
    for k in (5,6,7,8,9,11):
        rows = lessons[k][1:]
        cast = roles.get(str(k),'0'*len(rows))
        jobs.append((k,k//3,[(int(cast[j]),row[1]) for j,row in enumerate(rows)]))
    for k in (36,38,42,46,50):
        path = Path('tools/library/data') / f'1-{k-32:02}.json'
        rows = json.loads(path.read_text())[1:]
        jobs.append((k,1,[(0,row[1]) for row in rows]))
    render(jobs,os.environ['KOKORO'],Path(os.environ['STORY_CACHE']),workers=3)
    for k,_,rows in jobs:
        src = out/f'{k}.mp3'
        meta = src.with_suffix('.json')
        marks = json.loads(meta.read_text())[1]
        if k<12:
            bank[0][k] = marks
            target = root/f'{k}.mp3'
        else:
            target = root/'library'/'us'/f'1-{k-32:02}.mp3'
            digest = hashlib.sha256(json.dumps([en for _,en in rows]).encode()).hexdigest()
            target.with_suffix('.json').write_text(json.dumps([digest,marks]))
        if k==5:  # Rain uses the same course file even in the hybrid edition.
            src.replace(target)
            meta.unlink()
        else:
            shutil.copyfile(src,target)
    (root/'marks.js').write_text('var timings='+json.dumps(bank))
    Path('tools/library/times/us.json').write_text(json.dumps(bank[0]))


if __name__=='__main__':
    main()
