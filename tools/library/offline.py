"""Build full and single-accent offline archives. Keep original MP3s and cue times."""
from pathlib import Path
import sys, zipfile

root = Path(__file__).resolve().parents[2] / 'dist'
accents = ('us', 'p225', 'p374', 'p248')

def voice(path):
    if path.parent.name == 'checks':
        return int(path.stem.split('-')[1])
    return 0 if path.parent == root else accents.index(path.parent.name)

def build(folder, accent):
    name = ('US','UK','AU','IN')[accent] if accent is not None else 'Full'
    target = folder / ('momoEn-' + name + '.zip')
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(root.rglob('*')):
            if not f.is_file() or f.suffix == '.json':
                continue  # Timing arrays are embedded in the JS lesson files.
            if f.suffix == '.mp3' and accent is not None and voice(f) != accent:
                continue
            data = f.read_bytes()
            if f.name == 'index.html' and accent is not None:
                data = data.replace(b'<main>', b'<main data-voice="%d">' % accent)
            z.writestr(f.relative_to(root).as_posix(), data)
    with zipfile.ZipFile(target) as z:
        assert z.testzip() is None
        assert sum(p.endswith('.mp3') for p in z.namelist()) == (552 if accent is None else 138)
    print(target.name, round(target.stat().st_size / 2**20, 2), 'MiB')

if __name__ == '__main__':
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    for accent in (0,1,2,3,None):
        build(folder, accent)
