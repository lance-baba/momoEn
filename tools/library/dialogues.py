"""Export conversation-only cuts. Never depend on a background timer to skip a quiz."""
import subprocess
def export(root,catalog,lessons,banks):
 clips={}
 for k in (72,73,85,88,97,99):
  roles=[int(row[0].split(':')[2]) for row in lessons[k][1:]]
  first=1
  end=roles.index(3)
  assert roles[0]==0 and all(x in (1,2) for x in roles[first:end])
  marks=banks[k]
  start=marks[first]
  timeline=[round(v-start,3) for v in marks[first:end+1]]
  src=root/'us'/(catalog[k][1]+'.mp3')
  dest=root/'us'/f'story-{k}.mp3'
  if not dest.exists() or src.stat().st_mtime>dest.stat().st_mtime:
   subprocess.run(['ffmpeg','-v','error','-y','-i',str(src),'-ss',str(start),'-t',str(timeline[-1]),
                   '-map_metadata','-1','-ac','1','-ar','22050','-b:a','40k',str(dest)],check=True)
  clips[k]=[first,start,timeline]
 return clips
