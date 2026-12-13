"""Package a compact static site without re-encoding any of the family masters.
Use a separate, empty build directory. Needs fdkaac, ffmpeg and ffprobe.
"""
import concurrent.futures,json,os,subprocess,sys,shutil
from pathlib import Path

root=Path('dist')
def training(f):
 return f.suffix=='.mp3' and f.stem.startswith(('s0-','s1-','s2-','s3-'))
def encode(f):
 dst=(target/f).with_suffix('.m4a')
 dst.parent.mkdir(parents=True,exist_ok=True)
 if dst.exists() and dst.stat().st_mtime>=f.stat().st_mtime:return
 tmp=dst.with_suffix('.tmp.m4a')
 with subprocess.Popen(['ffmpeg','-v','error','-i',str(f),'-ac','1','-ar','32000','-f','wav','-'],stdout=subprocess.PIPE) as pipe:
  subprocess.run(['fdkaac','-S','-p','5','-G','1','-b','16000','-o',str(tmp),'-'],stdin=pipe.stdout,check=True)
  assert pipe.wait()==0
 duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(tmp)]))
 assert abs(duration-json.loads(f.with_suffix('.json').read_text())[1][-1])<.04,(dst,duration)
 tmp.replace(dst)
if __name__=='__main__':
 target=Path(sys.argv[1])
 if target.resolve()==Path('.').resolve() or root.resolve() in target.resolve().parents:raise ValueError('Use a separate directory')
 with concurrent.futures.ThreadPoolExecutor(int(os.getenv('ENCODERS','2'))) as pool:
  for n,_ in enumerate(pool.map(encode,sorted(f for f in root.rglob('*.mp3') if training(f)))):
   if n%30==0:print(n,flush=True)
 if '--training-only' not in sys.argv:
  for f in root.rglob('*'):
   if not f.is_file() or f.suffix=='.json' or training(f) or f.stem.startswith('story-'):continue
   dst=target/f;dst.parent.mkdir(parents=True,exist_ok=True)
   if f.name=='player.js':
    dst.write_text(f.read_text().replace("'library/us/'+catalog[k][1]+'.mp3'","'library/us/'+catalog[k][1]+(k>=102&&k<526?'.m4a':'.mp3')"))
   elif f.suffix=='.mp3' and f.parent!=root/'listen':
    if not dst.exists() or dst.stat().st_mtime<f.stat().st_mtime:
     subprocess.run(['ffmpeg','-v','error','-y','-i',str(f),'-map_metadata','-1','-ac','1','-ar','16000','-b:a','24k',str(dst)],check=True)
   else:shutil.copy(f,dst)
