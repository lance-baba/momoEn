"""Copy selected Twemoji 14 PNGs from the release tarball, preserving original files."""
import tarfile,sys,json
from pathlib import Path
from little import words
icons='''🐱🐶🐰🦆🐷🐮🐑🐥🐸🐦
🍎🍐🍌🍊🍋🍑🍈🍓🍒🍍
⚽🪁🥁🚂🚗⛵✈🧱🪆🧸
🎩🧦👟🥾🧥👕🧣🧤👗👜
🌳🍃🌷🐝🦋🐌🪱🐞🪨🍄
☕🥄🥣🍽🍲🍳🍼🫙🧻🧺
🚌🚚🚲🚕🚐🚜🚀🚢🚁🛴
🐟🐳🦀🦭🐢⭐🐬🦈🐚🐧
📕⏰💡🪑🪵🛏🛌🛌🪥🧻
☀🌙⭐☁🌈💧❄⛄🎈🎡'''
names=[w.split('|')[0] for g in words.split('\n\n') for w in g.splitlines()[1:]]
mapping=dict(zip(names,icons.replace('\n','')))
base=Path('dist/library/icons')
base.mkdir(exist_ok=True)
with tarfile.open(sys.argv[1]) as f:
 for name,e in mapping.items():
  code=hex(ord(e))[2:]
  (base/(name+'.png')).write_bytes(f.extractfile('twemoji-14.0.2/assets/72x72/'+code+'.png').read())
 (base/'LICENSE.txt').write_bytes(f.extractfile('twemoji-14.0.2/LICENSE-GRAPHICS').read())
from world import cards
with tarfile.open(sys.argv[1]) as f:
 for code,*_ in cards:
  key='-'.join(hex(ord(ch)-65+0x1f1e6)[2:] for ch in code)
  (base/(code+'.png')).write_bytes(f.extractfile('twemoji-14.0.2/assets/72x72/'+key+'.png').read())
 (base/'box.png').write_bytes(f.extractfile('twemoji-14.0.2/assets/72x72/1f4e6.png').read())
 (base/'umbrella.png').write_bytes(f.extractfile('twemoji-14.0.2/assets/72x72/2602.png').read())
