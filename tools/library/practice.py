"""Validate hand-selected goals and cross-lesson pairs against actual US cues."""
from pathlib import Path
import csv, re

targets=list(csv.DictReader(Path('tools/library/targets.csv').open()))
assert [int(t['id']) for t in targets]==list(range(102))

def practice(lessons, tracks):
 def clip(k,line,word):
  n=int(line)-1
  assert 0<=n<len(lessons[k])-1
  _,en,cn=lessons[k][n+1]
  assert word in re.findall('[a-z]+',en.lower()),(k,word,en)
  return [k,tracks[k][n],tracks[k][n+1],en,cn]
 result=[]
 for k,t in enumerate(targets):
  assert t['title']==lessons[k][0]
  w=t['word']
  a=clip(k,t['line'],w)
  b=clip(int(t['partner']),t['partner_line'],w)
  assert a[0]!=b[0] and a[3]!=b[3]
  result.append([t['aim'],w,a,b])
 return result
