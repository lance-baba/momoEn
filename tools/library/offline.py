"""Build the US-only player with original audio and embedded cue times."""
from pathlib import Path
import sys, zipfile

root = Path(__file__).resolve().parents[2] / 'dist'

def build(folder, edition="full"):
    folder.mkdir(parents=True, exist_ok=True)
    assert edition in ('full', 'hybrid', 'text')
    target = folder / ('momoEn-US.zip' if edition == 'full' else 'momoEn-'+edition+'.zip')
    expected = ({f'{i}.mp3' for i in range(12)} |
                {f'checks/{i}-0.mp3' for i in range(36)} |
                {f'library/us/{p.stem}.mp3' for p in (root / 'library/us').glob('*.json')})
    expected.update('library/us/story-%s.mp3' % k for k in (72,73,85,88,97,99))
    assert len(expected) == 578
    expected.update('listen/'+p.stem+'.mp3' for p in (root/'listen').glob('*.json'))
    if edition == 'hybrid':
        expected = {name for name in expected if name.startswith('listen/')}
        assert len(expected) == 148
        expected.add('5.mp3')  # Rain scene from the original course
    elif edition == 'text':
        expected = set()
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(root.rglob('*')):
            if f.is_file() and f.suffix != '.json':
                name = f.relative_to(root).as_posix()
                if f.suffix == '.mp3' and name not in expected:
                    continue
                if name == 'index.html':
                    z.writestr(name, f.read_text().replace('<html ', f'<html data-edition="{edition}" ', 1))
                else:
                    z.write(f, name)
    with zipfile.ZipFile(target) as z:
        assert z.testzip() is None
        assert {p for p in z.namelist() if p.endswith('.mp3')} == expected
    print(target.name, round(target.stat().st_size / 2**20, 2), 'MiB')

if __name__ == '__main__':
    for edition in sys.argv[2:] or ['full']:
        build(Path(sys.argv[1]), edition)
