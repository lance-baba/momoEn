"""Bilingual listening drills. Split synthesis only at spoken phrase boundaries."""
from pathlib import Path
import re, json, random
words=dict(re.findall(r'^([a-z]+)\|([^|]+)\|',Path('tools/library/little.py').read_text(),re.M))
themes='动物 水果 玩具 衣物 花园 厨房 交通 海边 家居 天空'.split()
scenes='park cafe room room park cafe station sea room park'.split()
def items(i):
 return list(words)[i*10:i*10+10]
def line(scene,a,b,act,en,cn,voice=0):
 return [':'.join(['lab',scene,a,b,act,str(voice)]),en,cn]
def unit(title,goal,word,rows):
 assert all(w and m and c for w,m,c in rows)
 return title,goal,word,rows
def little():
 # In each picture game, the two cues describe the same pair of picture cards.
 pairs=[
 ('碰一碰','Touch the @,|then touch the %.','摸摸@，再摸摸%。','tap'),
 ('轮流找','I found the @,|can you find the %?','我找到了@，你能找到%吗？','tap'),
 ('再见啦','Say hi to the @,|and bye to the %!','向@问好，跟%再见！','bye'),
 ('拍手游戏','Clap for the @,|then wave to the %.','为@拍拍手，再向%挥手。','tap'),
 ('躲猫猫','The @ is hiding,|but I see the %.','@藏起来了，我还看得见%。','hide'),
 ('小小手指','Point to the @,|not the %.','指指@，别指%。','one'),
 ('一上一下','Up goes the @,|down goes the %!','@升上去，%降下来！','up'),
 ('谁在动','The @ moves,|but the % stays still.','@在动，%没动。','move'),
 ('一大一小','Look at the big @,|and the tiny %.','看看大大的@，还有小小的%。','big'),
 ('左边右边','The @ is on the left,|and the % is on the right.','@在左边，%在右边。','side'),
 ('先后出现','First comes the @,|then comes the %.','先出现@，再出现%。','appear'),
 ('听声选择','Is it the @,|or is it the %?','是@，还是%？','side'),
 ('数一数','One picture of a @,|two pictures of a %.','一张@图，两张%图。','two'),
 ('慢慢靠近','Here comes the @,|right next to the %.','@来啦，就在%旁边。','near'),
 ('一起摇摆','Shake the @,|then shake the %.','摇摇@，再摇摇%。','shake'),
 ('悄悄变大','The @ gets bigger,|and the % gets smaller.','@变大了，%变小了。','grow'),
 ('谁不见了','Keep your eye on the @,|the % is gone!','看好@，%不见啦！','gone'),
 ('比一比','Show me the @,|then point to the %.','把@指给我看，再指指%。','tap')]
 # Six related prompt types per session, alternating theme and challenge.
 for block in range(10):
  for h in range(10):
   rng=random.Random(101*h+block)
   rows=[]
   for turn in range(6):
    pool=[0,1,2,3,4,5,11,14,17] if block<3 else [6,7,8,9,10,11,13,14,15,16] if block<7 else [4,5,6,8,9,10,12,13,15,16,17]
    a=items(h);rng.shuffle(a)
    other=(h+block+1)%10
    b=items(other);rng.shuffle(b)
    if h==other:b=a[1:]+a[:1]
    for j,(x,y) in enumerate(zip(a,b)):
     title,en,cn,act=pairs[pool[(turn+block+j)%len(pool)]]
     text=en.replace('@',x).replace('%',y).replace('a apple','an apple').replace('a orange','an orange')
     rows.append(line(scenes[h],x,y,act,text,cn.replace('@',words[x]).replace('%',words[y])))
   yield unit(themes[h]+'和'+themes[other]+' · '+['摸一摸','找朋友','拍拍手','上下','左右','看变化','轮流动','比大小','数图片','听顺序'][block],
              '听出两个图名，和家长一起指一指',rows[0][0].split(':')[2],rows)
