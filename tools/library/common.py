from pathlib import Path
import json
def save(g,idx,name,rows):
 p=Path('tools/library/data');p.mkdir(exist_ok=True)
 f=p/f'{g}-{idx:02}.json'
 assert all(len(a)==3 and all(a) for a in rows)
 temp=f.with_suffix('.tmp')
 temp.write_text(json.dumps([name]+rows,ensure_ascii=False,indent=1));temp.replace(f)
