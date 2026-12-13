"""Build the US-only player with original audio and embedded cue times."""
from pathlib import Path
import sys, zipfile

root = Path(__file__).resolve().parents[2] / 'dist'

def build(folder):
    folder.mkdir(parents=True, exist_ok=True)
    target = folder / 'momoEn-US.zip'
    expected = ({f'{i}.mp3' for i in range(12)} |
                {f'checks/{i}-0.mp3' for i in range(36)} |
                {f'library/us/{p.stem}.mp3' for p in (root / 'library/us').glob('*.json')})
    expected.update('library/us/story-%s.mp3' % k for k in (72,73,85,88,97,99))
    assert len(expected) == 578
    expected.update('listen/'+p.stem+'.mp3' for p in (root/'listen').glob('*.json'))
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(root.rglob('*')):
            if f.is_file() and f.suffix != '.json':
                z.write(f, f.relative_to(root).as_posix())
    with zipfile.ZipFile(target) as z:
        assert z.testzip() is None
        assert {p for p in z.namelist() if p.endswith('.mp3')} == expected
    print(target.name, round(target.stat().st_size / 2**20, 2), 'MiB')

if __name__ == '__main__':
    build(Path(sys.argv[1]))
