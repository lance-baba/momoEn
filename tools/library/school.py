from common import save
from little import words
groups=[[r.split('|')[:2] for r in g.splitlines()[1:]] for g in words.split('\n\n')]
names='Mia Ben Lily Jack Zoe Leo Ruby Max Amy Sam'.split()
people='米娅 本 莉莉 杰克 佐伊 利奥 露比 麦克斯 艾米 山姆'.split()
num='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split()
units='零一二三四五六七八九十'.split()
def zh(n):return str(n)
def write(g,title,fn):
 rows=[]
 for j in range(7):
  a,z=groups[[1,2,3,5,6,8,0,9,4,7][g]][j]
  b,h=groups[[2,3,5,8,2,0,9,4,7,1][g]][(j+4)%10]
  if g==3:b,h=groups[5][(j+3)%8]
  who,person=names[(g+j)%10],people[(g+j)%10]
  x=j%5+3;y=j%3+1
  text=fn(j,who,person,a,z,b,h,x,y)
  for n,line in enumerate(text.splitlines()):
   en,cn=line.split('|')
   en=en.replace('a orange','an orange').replace('a apple','an apple').replace('a umbrella','an umbrella')
   rows.append([f'pair:{a}:{b}:{n}',en,cn])
 save(2,g*2+1,title,rows)
write(0,'水果店 · 找零钱',lambda j,w,p,a,z,b,h,x,y:f"""At the fruit stand, {w} has {num[x+y]} coins.|在水果摊前，{p}有{x+y}枚硬币。
The {a} costs {num[x]} coins today.|今天{z}卖{x}枚硬币。
How much will {w} have left after buying the {a}?|买下{z}后，{p}还剩多少钱？
Take {num[x]} away from {num[x+y]} and you get {num[y]}.|用{x+y}减去{x}，得到{y}。
That's enough for {w} to save {num[y]} {'coin' if y==1 else 'coins'} for tomorrow.|这样{p}可以给明天留{y}枚硬币。""")
write(1,'失物招领 · 辨认物品',lambda j,w,p,a,z,b,h,x,y:f"""{w} left a {a} somewhere at school.|{p}把{z}落在学校里了。
The last place {w} remembers is the {['music room','playground','library','art room','garden','gym','cafeteria','hall','classroom'][j]}.|{p}记得最后去过的地方是{['音乐室','操场','图书馆','美术室','花园','体育馆','食堂','大厅','教室'][j]}。
There's a {b} at the front desk, but no {a}.|前台有{h}，却没有{z}。
Would you send {w} to the front desk or back to the {['music room','playground','library','art room','garden','gym','cafeteria','hall','classroom'][j]}?|你会让{p}去前台还是回到{['音乐室','操场','图书馆','美术室','花园','体育馆','食堂','大厅','教室'][j]}？
Let's check the {['music room','playground','library','art room','garden','gym','cafeteria'][j]} for the {a} first.|先去{['音乐室','操场','图书馆','美术室','花园','体育馆','食堂'][j]}找找{z}吧。""")
write(2,'收拾行李 · 听顺序',lambda j,w,p,a,z,b,h,x,y:f"""{w} needs a {a} and a {b} for the school play.|参加校园剧，{p}需要{z}和{h}。
The {b} goes into the bag before the {a}.|{h}比{z}先放进包里。
Later, {w} takes the top item out first.|后来{p}先拿出最上面的物品。
Which item comes out of the bag first, the {a} or the {b}?|先从包里拿出来的是{z}还是{h}？
The {a} went in last, so it comes out first.|{z}最后放进去，所以最先拿出来。""")
write(3,'厨房时间 · 算结束时间',lambda j,w,p,a,z,b,h,x,y:f"""It's {num[j+1]} o'clock and {w} is on kitchen duty.|现在是{j+1}点，今天{p}在厨房值日。
It takes {num[x]} minutes to wash and dry the {a}.|洗净擦干{z}需要{x}分钟。
Putting the {b} away takes another {num[y]} {'minute' if y==1 else 'minutes'}.|收好{h}还需要{y}分钟。
How many minutes after {num[j+1]} will the two jobs be done?|两件事做完时是{j+1}点几分？
Add the times together and {w} finishes at {num[x+y]} past {num[j+1]}.|把时间相加，{p}会在{j+1}点{x+y}分完成。""")
write(4,'玩具城 · 认车票',lambda j,w,p,a,z,b,h,x,y:f"""Imagine a toy town where you can travel by giant {a}.|想象在玩具城里，你能坐着巨大的{z}旅行。
A ticket for the {a} has the number {num[2*j+2]} on it.|{z}的票上写着数字{2*j+2}。
The ticket with a picture of a {b} has the number {num[2*j+1]}.|画着{h}的票上写着数字{2*j+1}。
Which ticket should {w} choose for the ride on the {a}?|要乘坐{z}，{p}该选哪张票？
Choose number {num[2*j+2]}, the even number on the {a} ticket.|选{2*j+2}，也就是{z}票上的偶数。""")
write(5,'给家里画地图',lambda j,w,p,a,z,b,h,x,y:f"""{w} draws a {a} on a map of the house.|{p}在家里的地图上画了{z}。
A picture of a {b} goes {['above','below','to the left of','to the right of'][j%4]} the {a}.|{h}的图片放在{z}的{['上方','下方','左边','右边'][j%4]}。
Pretend you're standing on the picture of the {b}.|假装你正站在{h}的图片上。
Which way should you move to reach the {a} on the map?|朝哪个方向走才能到地图上的{z}？
Move {['down','up','right','left'][j%4]} from the {b} and you'll find the {a}.|从{h}向{['下','上','右','左'][j%4]}移动，就能找到{z}。""")
write(6,'记忆挑战 · 动物徽章',lambda j,w,p,a,z,b,h,x,y:f"""{w} designs a badge with a {a} on the front.|{p}设计了一枚正面有{z}的徽章。
On the back there's a {b} and the number {num[j+3]}.|背面有{h}和数字{j+3}。
Close your eyes and picture both sides of the badge that {w} made.|闭上眼，想象{p}做的徽章的两面。
Was the {a} on the same side as the number {num[j+3]}?|{z}和数字{j+3}在同一面吗？
No, the number was next to the {b}, opposite the {a}.|不，数字在{h}旁边，和{z}分处两面。""")
write(7,'日历谜题 · 星期几',lambda j,w,p,a,z,b,h,x,y:f"""On {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][j%7]}, {w} drew a {a}.|星期{['一','二','三','四','五','六','日'][j%7]}，{p}画了{z}。
Exactly {num[y+1]} days later, {w} drew a {b}.|刚好过了{y+1}天，{p}画了{h}。
Start with the day of the {a} and count forward.|从画{z}的那天开始往后数。
Which day of the week belongs under the picture of the {b}?|应该在{h}的图片下写星期几？
The {b} goes under {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][(j+y+1)%7]} on the calendar.|{h}应该放在日历上星期{['一','二','三','四','五','六','日'][(j+y+1)%7]}的位置。""")
write(8,'自然笔记 · 比较大小',lambda j,w,p,a,z,b,h,x,y:f"""{w} is making a poster about nature.|{p}正在做自然主题海报。
The picture of the {a} is {num[x+y]} inches tall.|{z}的图有{x+y}英寸高。
The picture of the {b} is only {num[x]} inches tall.|{h}的图只有{x}英寸高。
How much taller is the picture of the {a} than the one of the {b}?|{z}的图比{h}的图高多少？
The difference between {num[x+y]} and {num[x]} is {num[y]} {'inch' if y==1 else 'inches'}.|{x+y}和{x}相差{y}英寸。""")
write(9,'海边集市 · 平分卡片',lambda j,w,p,a,z,b,h,x,y:f"""{w} collects cards with a {a} on one side.|{p}收集一面画着{z}的卡片。
Each card has a picture of a {b} on the other side.|每张卡的另一面都画着{h}。
There are {num[2*j+4]} cards for {w} and a friend to share.|{p}和朋友有{2*j+4}张卡片可以分。
How many cards with a {a} will each person get if they share equally?|如果平分，每人能拿到几张画有{z}的卡片？
Half of {num[2*j+4]} is {num[j+2]}, so each friend gets {num[j+2]} cards.|{2*j+4}的一半是{j+2}，所以每人拿到{j+2}张卡片。""")
