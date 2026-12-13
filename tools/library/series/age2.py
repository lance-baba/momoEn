"""Listen, retain two clues, infer an answer, check the reasoning."""
from .base import *
names='Mia Leo Sam Amy Jack Lily Rose Max Anna Tom Zoe Lucy Noah Ben Emma Alex'.split()
nums='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split()
colors='red blue green yellow purple orange black white pink brown'.split()
zh='红 蓝 绿 黄 紫 橙 黑 白 粉 棕'.split()
places='library garden kitchen gym classroom museum playground park station theater'.split()
where='图书馆 花园 厨房 体育馆 教室 博物馆 操场 公园 车站 剧院'.split()
topics=[
 ('校园商店','听预算和单价，算出余额','books','book bag lamp clock brush towel bottle basket doll ball kite drum'),
 ('失物招领','从两个地点里筛出最后一处','room','hat scarf sock coat mitten bag shoe book doll boot bottle shirt'),
 ('节目录制','根据开始时间与时长算出结束时间','books','frog bunny dog duck cat cow pig sheep bird chick bear turtle'),
 ('运动会','按听到的号码找参赛队','park','tiger bunny dog duck cat shark pig sheep bird bee bear turtle'.replace('tiger','frog')),
 ('卡片分组','根据总数和组数算每组数量','cafe','plate spoon bowl cup lid bottle napkin pot pan apple pear peach'),
 ('模型展','听懂前后顺序，找到最后的模型','station','train taxi bus truck helicopter rocket plane car van bike tractor boat'),
 ('野外记录','用两次数量算出差值','park','bird bee ant frog worm butterfly snail duck turtle ladybug flower mushroom'.replace('ant','chick')),
 ('打包清单','听懂先装后取的顺序','room','hat book sock towel doll shirt scarf coat blanket pillow brush shoe'),
 ('海洋馆','记住动物与区域的对应关系','sea','whale shark fish crab seal dolphin turtle penguin starfish shell boat ship'),
 ('市集明信片','根据进货和售出情况算库存','park','rose flower leaf bee snail bird sun tree butterfly frog cloud star'.replace('rose','apple')),
 ('公交出行','根据车次和站名选对目的地','station','bus train van taxi boat ship plane bike car truck scooter helicopter'),
 ('图书角','排除错误线索，找对封面','books','moon star sun rainbow cloud tree flower bird whale bear rocket ship')]
def puzzle(kind,a,b):
 title,aim,scene,pool=topics[kind];obj=pool.split()[b];cn=words[obj]
 name=names[a];i=(a*3+b)%10;j=(i+1+b%9)%10
 loc,loc2=places[i],places[j];u,v=where[i],where[j]
 col,col2=colors[i],colors[j];c,d=zh[i],zh[j]
 start=8+a%9;cost=2+b%6;end=start-cost;z=nums
 if kind==9 and end==1:start+=1;end+=1
 if kind==0:
  rows=[
   (f'{name} has {z[start]} dollars,|and the {obj} costs {z[cost]} dollars.',f'{name}有{start}美元，{cn}要{cost}美元。'),
   (f'If {name} buys just one thing,|how much will be left after buying the {obj}?',f'如果{name}只买{cn}，会剩多少钱？'),
   (f'Take {z[cost]} away from {z[start]},|and {name} will have {z[end]} left.',f'{start}减去{cost}，{name}还剩{end}美元。')]
 elif kind==1:
  rows=[
   (f'{name} left the {loc}|and took the {obj} to the {loc2}.',f'{name}离开{u}，带着{cn}去了{v}。'),
   (f'Where did {name} go last|before reporting the missing {obj}?',f'{name}报告{cn}不见之前，最后去了哪里？'),
   (f'Try the {loc2} first,|because {name} had already left the {loc}.',f'先找{v}，因为{name}已经离开了{u}。')]
 elif kind==2:
  start=1+a%7;cost=1+b%4
  rows=[
   (f"{name} starts recording at {z[start]} o'clock,|and the show about the {obj} lasts {z[cost]} "+('hour.' if cost==1 else 'hours.'),f'{name}在{start}点开始录制，关于{cn}的节目长{cost}小时。'),
   (f'If {name} takes no breaks,|when will the show about the {obj} end?',f'如果{name}中途不休息，{cn}的节目几点结束？'),
   (f'Count forward from {z[start]},|and the {obj} show ends at {z[start+cost]}.',f'从{start}点往后数，{cn}节目在{start+cost}点结束。')]
 elif kind==3:
  rows=[
   (f'{name} belongs to team {z[a+1]},|the one with the {obj} on its flag.',f'{name}在{a+1}队，队旗上画着{cn}。'),
   (f'When {name} joins the parade,|which team number goes with the {obj}?',f'{name}加入游行时，{cn}对应几号队？'),
   (f'Follow the flag with the {obj},|and look for {name} on team {z[a+1]}.',f'跟着有{cn}的旗子，到{a+1}队找{name}。')]
 elif kind==4:
  groups=2+a%3;size=2+b%4;total=groups*size
  rows=[
   (f'{name} has {z[total]} matching cards,|each with a picture of a {obj}.',f'{name}有{total}张一样的卡片，上面都画着{cn}。'),
   (f'If {name} makes {z[groups]} equal piles,|how many {obj} cards go in each pile?',f'{name}把{cn}卡片平均分为{groups}堆，每堆几张？'),
   (f'Divide {z[total]} by {z[groups]},|and each pile gets {z[size]} {obj} cards.',f'{total}除以{groups}，每堆有{size}张{cn}卡片。')]
 elif kind in [5,7]:
  prev=pool.split()[(b+1+a%11)%12];pc=words[prev]
  if kind==5:
   rows=[
    (f'{name} displays the {prev} first,|then adds the {obj} at the end.',f'{name}先摆出{pc}，最后放上{cn}。'),
    (f'In the display that {name} built,|which model comes after the {prev}?',f'{name}布置的展台上，哪个模型排在{pc}后面？'),
    (f'The {obj} comes last,|right behind the model of the {prev}.',f'{cn}排在最后，就在{pc}模型后面。')]
  else:
   rows=[
    (f'{name} packs the {prev} first,|with the {obj} right on top.',f'{name}先放进{pc}，{cn}就压在上面。'),
    (f'When {name} opens the bag,|what has to come out before the {prev}?',f'{name}打开包，要先拿出什么才能拿到{pc}？'),
    (f'Lift out the {obj} first,|then reach down for the {prev}.',f'先取出{cn}，再往下拿{pc}。')]
 elif kind==6:
  rows=[
   (f'{name} took {z[start]} photos yesterday,|but only {z[cost]} of the {obj} today.',f'{name}昨天拍了{start}张照片，今天只拍了{cost}张{cn}的照片。'),
   (f'How many more photos did {name} take yesterday|than during the {obj} study today?',f'{name}昨天比今天观察{cn}时多拍了几张？'),
   (f'The difference is {z[end]},|since the count fell from {z[start]} to {z[cost]}.',f'相差{end}张，因为数量从{start}降到了{cost}。')]
 elif kind==8:
  rows=[
   (f'{name} walks past the {col} sign|and sees the {obj} by the {col2} sign.',f'{name}路过{c}色标牌，在{d}色标牌旁看到了{cn}。'),
   (f'Which sign should {name} draw|on a map showing the {obj}?',f'{name}在标有{cn}的地图上该画哪块标牌？'),
   (f'Mark the {obj} in {col2},|because {name} went past the {col} sign.',f'用{d}色标出{cn}，因为{name}走过了{c}色标牌。')]
 elif kind==9:
  rows=[
   (f'{name} brings {z[start]} postcards to the market,|all with a picture of a {obj}.',f'{name}带来{start}张画着{cn}的明信片。'),
   (f'If {name} sells {z[cost]} before lunch,|how many {obj} postcards remain?',f'如果{name}午饭前卖掉{cost}张，还剩多少张{cn}明信片？'),
   (f'After selling {z[cost]} of the {z[start]} cards,|there are {z[end]} {obj} postcards left.',f'{start}张卖了{cost}张，还剩{end}张{cn}明信片。')]
 elif kind==10:
  # A transit destination has to be somewhere a public exhibit can take place.
  venues=[('library','图书馆'),('city museum','市博物馆'),('exhibition hall','展览馆'),
          ('science center','科学中心'),('community center','社区中心'),('museum','博物馆'),
          ('fairgrounds','展览场'),('park','公园'),('station','车站'),('convention center','会展中心')]
  loc,u=venues[i]
  rows=[
   (f'{name} takes route {z[a+1]}|to see the {obj} exhibit at the {loc}.',f'{name}乘{a+1}路车到{u}看{cn}展。'),
   (f'Which route should {name} recommend|to someone visiting the {obj} exhibit?',f'有人要去看{cn}展，{name}该推荐哪路车？'),
   (f'For the {obj} exhibit at the {loc},|take route {z[a+1]} like {name}.',f'去{u}看{cn}展，要像{name}一样坐{a+1}路车。')]
 else:
  rows=[
   (f'{name} wants the book with the {obj},|the one with the {col} cover.',f'{name}想要画着{cn}的那本书，封面是{c}色。'),
   (f'Would {name} choose the {col2} book|if the {obj} were missing from the cover?',f'如果{d}色书的封面没有{cn}，{name}会选吗？'),
   (f'No, find the {col} book instead,|and check the cover for the {obj}.',f'不会，找{c}色那本，看看封面上有没有{cn}。')]
 return [line(scene,obj,'book',['clue','ask','check'][r],en.replace('a apple','an apple').replace('a orange','an orange'),cn) for r,(en,cn) in enumerate(rows)]
def lessons():
 for n in range(108):
  rows=[]
  for j in range(16):
   idx=(n+j*5)%12;seq=(n//12)*16+j
   a=(seq//12+seq%12*5)%16;b=seq%12
   rows+=puzzle(idx,a,b)
  yield unit(topics[n%12][0]+' · 任务'+str(n//12+1),topics[n%12][1],rows[0][0].split(':')[2],rows)
