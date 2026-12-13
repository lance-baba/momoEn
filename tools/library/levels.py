"""Estimate listening load within each age group; keep stable IDs separate from order."""
import re
from collections import Counter
from statistics import mean,median
from math import log2
from practice import targets

# Task demands are editorial priors. Higher scores require holding more clues in mind.
def task(g,idx):
 if g==0:return .25 if idx<10 else .7
 if g==1:return .35 if idx%2==0 else .86
 if g==2:return .55 if idx%2==0 else [.52,.3,.48,.97,.34,.66,.44,1,.72,.93][idx//2]
 return [.4,.47,.29,.43,.41,.3,.8,.25,.64,.5,.55,.24,.78,.62,.45,
         .48,.37,.4,.56,.52,.81,.53,.9,.54,.95,.67,.91,.8,.88,.51][idx]

def grade(catalog,groups,lessons):
 reports=[]
 for g,q in enumerate(groups):
  rows={k:[re.findall(r"[a-z]+(?:'[a-z]+)?",r[1].lower()) for r in lessons[k][1:]] for k in q}
  freq=Counter(w for lines in rows.values() for row in lines for w in row)
  total=sum(freq.values())
  features={}
  for k in q:
   lines=rows[k];words=[w for row in lines for w in row];dur=catalog[k][2]
   avg=mean(map(len,lines))
   rare=mean(log2((1+total)/(1+freq[w]))+.22*max(0,len(w)-5) for w in words)
   rate=60*len(words)/median(dur)
   idx=catalog[k][1]
   load=task(g,int(idx[2:])) if idx else 0
   features[k]=(avg,rare,rate,load)
  main=q[3:]
  def rank(k,j):
   return sum(features[i][j]<features[k][j] for i in main)/len(main)
  def score(k):
   return sum(w*rank(k,j) for j,w in enumerate([.31,.25,.17,.27]))
  # The three short orientation tracks always come first. Teach a word before its recall game.
  scores={k:score(k) for k in main}
  ordered=[]
  while main:
   choices=[k for k in main if g or int(catalog[k][1][2:])<10 or k-10 in ordered]
   # Preserve prerequisites, quiz membership and saved stage results.
   pick=min(choices,key=lambda k:(int(targets[k]['stage']),scores[k],k))
   ordered.append(pick);main.remove(pick)
  q[3:]=ordered
  for pos,k in enumerate(q):
   stage=0 if pos<len(q)//3 else 1 if pos<2*len(q)//3 else 2
   assert int(targets[k]["stage"])==stage+1
   catalog[k].extend([stage,round(3*pos/(len(q)-1),3)])
   reports.append([g,pos+1,stage+1,k,catalog[k][0],*[round(x,2) for x in features[k]]])
 return reports
