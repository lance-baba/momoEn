"""Read hand-authored cue sheets. One row = visual | spoken line | family translation."""
from pathlib import Path
def books(paths):
 for path in paths:
  g=int(Path(path).stem[0])
  for section in Path(path).read_text().strip().split('\n\n'):
   head,*lines=section.splitlines()
   key,title,scene,hero,summary=head.split('|')
   assert key.startswith(f'r{g}-') and lines
   rows=[]
   for s in lines:
    visual,en,zh=s.split('|')
    assert en.strip() and zh.strip() and len(en)<155,s
    parts=visual.split()
    if hero=='talk':
     role,icon=parts
     cue=['lab',scene,icon,'book','talk',role]
    else:
     role='0'
     prop=parts[0]
     cue=['lab',scene,hero,prop,parts[1] if len(parts)>1 else 'side',role]
    rows.append((':'.join(cue),en,zh))
   yield key,g,title,summary,rows

def new_tracks(paths):
 for key,g,title,summary,rows in books(paths):
  yield key,g,[(int(cue.split(':')[-1]),en) for cue,en,_ in rows]
